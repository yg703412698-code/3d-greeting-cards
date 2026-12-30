import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { PALETTES } from '../cardState.js';
import { FireworksAndTrail } from './FireworksAndTrail.js';

// =========================================
// GLSL Shaders
// =========================================
const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uBgTop;
  uniform vec3 uBgBottom;
  uniform vec3 uNebulaGlow;
  uniform float uTime;
  varying vec3 vWorldPos;

  void main() {
    vec3 dir = normalize(vWorldPos);
    float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 col = mix(uBgBottom, uBgTop, smoothstep(0.15, 0.88, h));

    // Subtle cosmic nebula mist band behind the tree
    float wave = sin(dir.x * 2.4 + uTime * 0.06) * cos(dir.z * 2.1 - uTime * 0.04);
    float mist = smoothstep(0.45, -0.25, abs(dir.y - 0.06 + wave * 0.12));
    col += uNebulaGlow * mist * 0.11;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const TREE_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aStartPos;
  attribute float aHeightRatio;
  attribute float aColorMix;
  attribute float aIsJewel;
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uAssemble;
  uniform float uPixelRatio;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorGold;
  uniform vec3 uColorAccent;

  varying vec3 vColor;
  varying float vAlpha;

  float easeOutCubic(float t) {
    return 1.0 - pow(1.0 - t, 3.0);
  }

  void main() {
    // Bottom-to-top staggered spiral assembly
    float delay = aHeightRatio * 0.36 + fract(aPhase * 1.73) * 0.16;
    float localP = clamp((uAssemble - delay) / (1.0 - delay + 0.001), 0.0, 1.0);
    float p = easeOutCubic(localP);

    // Gentle drift while scattered in intro space
    vec3 startPos = aStartPos;
    float introAngle = uTime * 0.16 + aPhase * 0.25;
    float cs = cos(introAngle);
    float sn = sin(introAngle);
    startPos.xz = mat2(cs, -sn, sn, cs) * startPos.xz;
    startPos.y += sin(uTime * 0.7 + aPhase) * 0.35;

    // Interpolate with logarithmic vortex swirl
    vec3 pos = mix(startPos, position, p);
    float swirlAngle = (1.0 - p) * (5.2 + aHeightRatio * 2.4) * smoothstep(0.0, 0.08, localP);
    float swC = cos(swirlAngle);
    float swS = sin(swirlAngle);
    pos.xz = mat2(swC, -swS, swS, swC) * pos.xz;

    // Subtle organic breathing when assembled
    float breathe = sin(uTime * 1.45 + aPhase + aHeightRatio * 5.0) * 0.032 * p;
    pos.xz *= (1.0 + breathe);
    pos.y += cos(uTime * 1.1 + aPhase) * 0.025 * p;

    // Theme-harmonized vertical & jewel coloring
    vec3 baseCol = mix(uColorSecondary, uColorPrimary, clamp(aColorMix * 0.75 + aHeightRatio * 0.4, 0.0, 1.0));
    baseCol = mix(baseCol, uColorGold, smoothstep(0.55, 1.0, aHeightRatio) * 0.55);

    if (aIsJewel > 0.5) {
      baseCol = mix(uColorGold, uColorAccent, fract(aPhase * 3.17));
    }

    float twinkle = 0.68 + 0.32 * sin(uTime * (2.6 + fract(aPhase) * 2.4) + aPhase * 6.2831);
    float introDim = mix(0.42, 1.0, p);

    vColor = baseCol * (aIsJewel > 0.5 ? 1.28 : 0.96);
    vAlpha = twinkle * introDim * (aIsJewel > 0.5 ? 0.95 : 0.78);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float sizeScale = aSize * mix(0.75, 1.0, p) * (0.88 + 0.22 * twinkle);
    gl_PointSize = clamp(sizeScale * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0)), 1.5, 52.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const TREE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;

    // Soft glowing disc — prevents additive whiteout under UnrealBloomPass
    float falloff = pow(1.0 - d, 2.25);
    vec3 col = mix(vColor, vec3(1.0, 0.97, 0.99), falloff * 0.28);
    gl_FragColor = vec4(col, falloff * vAlpha * 0.62);
  }
`;

const RIBBON_VERTEX_SHADER = /* glsl */ `
  attribute float aT;
  attribute float aStrand;
  attribute float aOffset;
  attribute float aSize;

  uniform float uTime;
  uniform float uAssemble;
  uniform float uPixelRatio;
  uniform vec3 uRibbonA;
  uniform vec3 uRibbonB;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float flowT = fract(aT + uTime * 0.055);
    float reveal = smoothstep(0.28, 0.96, uAssemble);

    float y = mix(-3.15, 3.55, flowT);
    float coneR = (1.0 - flowT) * 2.68 + 0.14;
    float angle = flowT * 23.8 + aStrand * 3.14159265 - uTime * 0.35;

    float radialJitter = aOffset * (0.16 + (1.0 - flowT) * 0.12);
    float r = coneR + radialJitter;

    vec3 targetPos = vec3(cos(angle) * r, y + aOffset * 0.08, sin(angle) * r);
    vec3 scatteredPos = vec3(cos(angle * 0.5) * (r + 5.5), y * 1.4, sin(angle * 0.5) * (r + 5.5));
    vec3 pos = mix(scatteredPos, targetPos, reveal);

    float edgeFade = smoothstep(0.0, 0.08, flowT) * smoothstep(1.0, 0.92, flowT);
    float shimmer = 0.72 + 0.28 * sin(uTime * 5.0 + flowT * 42.0 + aStrand * 3.0);

    vColor = mix(uRibbonA, uRibbonB, aStrand * 0.7 + flowT * 0.3);
    vAlpha = reveal * edgeFade * shimmer * 0.85;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0)), 1.5, 42.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const RIBBON_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.01) discard;
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float falloff = pow(1.0 - d, 2.1);
    vec3 col = mix(vColor, vec3(1.0, 0.98, 0.95), falloff * 0.35);
    gl_FragColor = vec4(col, falloff * vAlpha * 0.68);
  }
`;

const RING_VERTEX_SHADER = /* glsl */ `
  attribute float aRadius;
  attribute float aAngle;
  attribute float aSize;

  uniform float uTime;
  uniform float uAssemble;
  uniform float uPixelRatio;
  uniform vec3 uRingColor;
  uniform vec3 uGoldColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float reveal = smoothstep(0.08, 0.72, uAssemble);
    float rot = aAngle + uTime * (0.28 / max(aRadius * 0.45, 0.5));
    float ripple = sin(aRadius * 4.2 - uTime * 2.1) * 0.085;
    float r = aRadius * mix(1.85, 1.0, reveal);

    vec3 pos = vec3(cos(rot) * r, -3.38 + ripple, sin(rot) * r);

    float ringWave = 0.55 + 0.45 * sin(aRadius * 5.0 - uTime * 2.0);
    vColor = mix(uRingColor, uGoldColor, smoothstep(0.6, 3.6, aRadius) * 0.45 + ringWave * 0.25);
    vAlpha = reveal * (1.0 - smoothstep(3.1, 4.4, aRadius)) * (0.35 + 0.55 * ringWave);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0)), 1.5, 30.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const RING_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.01) discard;
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float falloff = pow(1.0 - d, 2.2);
    gl_FragColor = vec4(vColor, falloff * vAlpha * 0.56);
  }
`;

const SNOW_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uTint;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    float spanY = 18.0;
    pos.y = mod(pos.y - uTime * aSpeed + 9.0, spanY) - 9.0;
    pos.x += sin(uTime * 0.45 + aPhase) * 0.55;
    pos.z += cos(uTime * 0.38 + aPhase * 1.3) * 0.55;

    float twinkle = 0.55 + 0.45 * sin(uTime * 2.2 + aPhase * 4.0);
    vColor = mix(vec3(0.95, 0.97, 1.0), uTint, 0.38);
    vAlpha = twinkle * 0.65;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0)), 1.4, 24.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SNOW_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float falloff = pow(1.0 - d, 2.0);
    gl_FragColor = vec4(vColor, falloff * vAlpha * 0.55);
  }
`;

const HALO_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HALO_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uCoreColor;
  uniform vec3 uGlowColor;
  uniform float uIntensity;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float core = exp(-r * 5.2);
    float crossH = exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 2.4);
    float crossV = exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 2.4);
    vec2 rotP = vec2(p.x * 0.7071 - p.y * 0.7071, p.x * 0.7071 + p.y * 0.7071);
    float diag = (exp(-abs(rotP.y) * 34.0) * exp(-abs(rotP.x) * 3.6) +
                  exp(-abs(rotP.x) * 34.0) * exp(-abs(rotP.y) * 3.6)) * 0.48;

    float pulse = 0.88 + 0.12 * sin(uTime * 3.0);
    float light = (core * 1.15 + (crossH + crossV) * 0.78 + diag) * pulse * uIntensity;
    vec3 col = mix(uGlowColor, uCoreColor, clamp(core * 1.4, 0.0, 1.0));
    gl_FragColor = vec4(col * light, clamp(light, 0.0, 1.0));
  }
`;

// =========================================
// Helper: Build 3D Faceted 5-Point Star Mesh
// =========================================
function createStarGeometry(outerR = 0.48, innerR = 0.21, depth = 0.17) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 5 + Math.PI / 2;
    pts.push(new THREE.Vector2(Math.cos(angle) * r, Math.sin(angle) * r));
  }

  const positions = [];
  const frontApex = [0, 0, depth];
  const backApex = [0, 0, -depth];

  for (let i = 0; i < 10; i += 1) {
    const a = pts[i];
    const b = pts[(i + 1) % 10];
    // Front facet
    positions.push(...frontApex, a.x, a.y, 0, b.x, b.y, 0);
    // Back facet
    positions.push(...backApex, b.x, b.y, 0, a.x, a.y, 0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

// =========================================
// Main TreeScene Controller
// =========================================
export class TreeScene {
  constructor(container, initialThemeIndex = 0) {
    this.container = container;
    this.isMobile = window.innerWidth < 768;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    this.assembleTarget = 0;
    this.assembleValue = 0;
    this.assembleElapsed = 0;
    this.isAssembling = false;
    this.assemblyFinished = false;
    this.cardExpanded = false;
    this.starFlareBoost = 0;

    this.currentThemeIndex = initialThemeIndex;
    this.targetPalette = PALETTES[initialThemeIndex] || PALETTES[0];
    this.liveColors = this._createColorSet(this.targetPalette);

    // Three.js Core
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.container.appendChild(this.renderer.domElement);

    // Post-Processing: UnrealBloomPass tuned to preserve rich pastel/neon saturation
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.88,
      0.55,
      0.24
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.minDistance = 6.2;
    this.controls.maxDistance = 21.0;
    this.controls.minPolarAngle = Math.PI * 0.22;
    this.controls.maxPolarAngle = Math.PI * 0.62;
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 0.72;

    this._setInitialCameraPosition();

    // Raycasting helpers for tap fireworks & fingertip trail
    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this.rayPlane = new THREE.Plane();
    this.rayIntersect = new THREE.Vector3();
    this.cameraDir = new THREE.Vector3();

    // Scene Layers
    this._buildSkyDome();
    this._buildBackgroundStars();
    this._buildTreeParticles();
    this._buildSpiralRibbons();
    this._buildStarTopper();
    this._buildBaseRings();
    this._buildSnowAndDust();

    this.fx = new FireworksAndTrail(this.scene, this.targetPalette.fireworks);

    // Resize & Animation loop
    this.clock = new THREE.Clock();
    this._onResize = this._handleResize.bind(this);
    window.addEventListener('resize', this._onResize);

    this.rafId = 0;
    this._animate = this._loop.bind(this);
    this._loop();
  }

  _createColorSet(p) {
    return {
      bgTop: new THREE.Color(p.bgTop),
      bgBottom: new THREE.Color(p.bgBottom),
      primary: new THREE.Color(p.primary),
      secondary: new THREE.Color(p.secondary),
      gold: new THREE.Color(p.gold),
      accent: new THREE.Color(p.accent),
      ribbonA: new THREE.Color(p.ribbonA),
      ribbonB: new THREE.Color(p.ribbonB),
      ring: new THREE.Color(p.ring),
      starCore: new THREE.Color(p.starCore),
      starGlow: new THREE.Color(p.starGlow)
    };
  }

  _getIdealFraming() {
    const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
    const isPortrait = aspect < 0.85;
    if (isPortrait) {
      return {
        distance: Math.min(16.2, Math.max(12.8, 10.6 / Math.max(aspect, 0.45))),
        targetY: this.cardExpanded ? -0.82 : 0.12
      };
    }
    return {
      distance: 11.4,
      targetY: this.cardExpanded ? -0.35 : 0.18
    };
  }

  _setInitialCameraPosition() {
    const { distance } = this._getIdealFraming();
    this.camera.position.set(0, 1.4, distance + 3.2);
    this.controls.target.set(0, 0.15, 0);
    this.controls.update();
  }

  _buildSkyDome() {
    const skyGeo = new THREE.SphereGeometry(75, 24, 16);
    this.skyMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uBgTop: { value: this.liveColors.bgTop.clone() },
        uBgBottom: { value: this.liveColors.bgBottom.clone() },
        uNebulaGlow: { value: this.liveColors.primary.clone() },
        uTime: { value: 0 }
      },
      vertexShader: SKY_VERTEX_SHADER,
      fragmentShader: SKY_FRAGMENT_SHADER,
      side: THREE.BackSide,
      depthWrite: false
    });
    this.skyMesh = new THREE.Mesh(skyGeo, this.skyMaterial);
    this.scene.add(this.skyMesh);
  }

  _buildBackgroundStars() {
    const count = 850;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      const r = 24 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      sizes[i] = 1.6 + Math.random() * 3.2;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(new Float32Array(count), 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    this.bgStarsMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.pixelRatio },
        uTint: { value: this.liveColors.accent.clone() }
      },
      vertexShader: SNOW_VERTEX_SHADER,
      fragmentShader: SNOW_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.bgStars = new THREE.Points(geo, this.bgStarsMat);
    this.scene.add(this.bgStars);
  }

  _buildTreeParticles() {
    const count = this.isMobile ? 15000 : 22000;
    const targetPositions = new Float32Array(count * 3);
    const startPositions = new Float32Array(count * 3);
    const heightRatio = new Float32Array(count);
    const colorMix = new Float32Array(count);
    const isJewel = new Float32Array(count);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    const treeBottom = -3.2;
    const treeHeight = 6.8;
    const baseRadius = 2.65;

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      // Bias slightly toward bottom for lush uniform density across wider lower boughs
      const h = 1.0 - Math.pow(Math.random(), 0.72);
      const y = treeBottom + h * treeHeight;

      // 8-tiered scalloped bough silhouette
      const tierPhase = (h * 8.0) % 1.0;
      const tierFlare = 0.74 + 0.3 * Math.pow(1.0 - tierPhase, 0.7);
      const angle = Math.random() * Math.PI * 2;
      const lobe = 1.0 + 0.085 * Math.sin(angle * 5.0 + h * 11.0);

      const maxR = Math.pow(1.0 - h, 0.94) * baseRadius * tierFlare * lobe;
      const jewel = Math.random() < 0.085 ? 1.0 : 0.0;
      // Jewels sit near outer tips; foliage fills outer shell with soft volumetric depth
      const shell = jewel > 0.5 ? 0.88 + Math.random() * 0.16 : Math.pow(Math.random(), 0.36);
      const r = maxR * shell;

      targetPositions[i3] = Math.cos(angle) * r;
      targetPositions[i3 + 1] = y + (Math.random() - 0.5) * 0.14;
      targetPositions[i3 + 2] = Math.sin(angle) * r;

      // Scattered cosmic galaxy ring for intro state
      const sRadius = 5.5 + Math.random() * 11.5;
      const sAngle = Math.random() * Math.PI * 2;
      const sElev = (Math.random() - 0.5) * 9.5;
      startPositions[i3] = Math.cos(sAngle) * sRadius;
      startPositions[i3 + 1] = sElev;
      startPositions[i3 + 2] = Math.sin(sAngle) * sRadius;

      heightRatio[i] = h;
      colorMix[i] = Math.min(1, Math.max(0, shell * 0.7 + Math.sin(angle * 2.0 + h * 6.0) * 0.15 + 0.15));
      isJewel[i] = jewel;
      sizes[i] = jewel > 0.5 ? 4.4 + Math.random() * 3.8 : 1.7 + Math.random() * 2.8;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(targetPositions, 3));
    geo.setAttribute('aStartPos', new THREE.BufferAttribute(startPositions, 3));
    geo.setAttribute('aHeightRatio', new THREE.BufferAttribute(heightRatio, 1));
    geo.setAttribute('aColorMix', new THREE.BufferAttribute(colorMix, 1));
    geo.setAttribute('aIsJewel', new THREE.BufferAttribute(isJewel, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    this.treeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAssemble: { value: 0 },
        uPixelRatio: { value: this.pixelRatio },
        uColorPrimary: { value: this.liveColors.primary.clone() },
        uColorSecondary: { value: this.liveColors.secondary.clone() },
        uColorGold: { value: this.liveColors.gold.clone() },
        uColorAccent: { value: this.liveColors.accent.clone() }
      },
      vertexShader: TREE_VERTEX_SHADER,
      fragmentShader: TREE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.treePoints = new THREE.Points(geo, this.treeMaterial);
    this.treePoints.frustumCulled = false;
    this.scene.add(this.treePoints);
  }

  _buildSpiralRibbons() {
    const count = this.isMobile ? 2800 : 3800;
    const dummyPos = new Float32Array(count * 3);
    const aT = new Float32Array(count);
    const aStrand = new Float32Array(count);
    const aOffset = new Float32Array(count);
    const aSize = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      aT[i] = Math.random();
      aStrand[i] = i % 2;
      aOffset[i] = (Math.random() - 0.5) * 2.0;
      aSize[i] = 2.0 + Math.random() * 3.1;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(dummyPos, 3));
    geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1));
    geo.setAttribute('aStrand', new THREE.BufferAttribute(aStrand, 1));
    geo.setAttribute('aOffset', new THREE.BufferAttribute(aOffset, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1));

    this.ribbonMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAssemble: { value: 0 },
        uPixelRatio: { value: this.pixelRatio },
        uRibbonA: { value: this.liveColors.ribbonA.clone() },
        uRibbonB: { value: this.liveColors.ribbonB.clone() }
      },
      vertexShader: RIBBON_VERTEX_SHADER,
      fragmentShader: RIBBON_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.ribbonPoints = new THREE.Points(geo, this.ribbonMaterial);
    this.ribbonPoints.frustumCulled = false;
    this.scene.add(this.ribbonPoints);
  }

  _buildStarTopper() {
    this.starGroup = new THREE.Group();
    this.starGroup.position.set(0, 3.88, 0);

    const starGeo = createStarGeometry(0.44, 0.19, 0.15);
    this.starMeshMat = new THREE.MeshBasicMaterial({
      color: this.liveColors.starCore.clone(),
      transparent: true,
      opacity: 0
    });
    this.starMesh = new THREE.Mesh(starGeo, this.starMeshMat);
    this.starGroup.add(this.starMesh);

    const haloGeo = new THREE.PlaneGeometry(3.2, 3.2);
    this.haloMat = new THREE.ShaderMaterial({
      uniforms: {
        uCoreColor: { value: this.liveColors.starCore.clone() },
        uGlowColor: { value: this.liveColors.starGlow.clone() },
        uIntensity: { value: 0 },
        uTime: { value: 0 }
      },
      vertexShader: HALO_VERTEX_SHADER,
      fragmentShader: HALO_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.haloMesh = new THREE.Mesh(haloGeo, this.haloMat);
    this.starGroup.add(this.haloMesh);

    this.scene.add(this.starGroup);
  }

  _buildBaseRings() {
    const count = this.isMobile ? 2400 : 3400;
    const dummyPos = new Float32Array(count * 3);
    const aRadius = new Float32Array(count);
    const aAngle = new Float32Array(count);
    const aSize = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      // Cluster lightly around 4 concentric galaxy rings
      const ringBand = Math.floor(Math.random() * 4);
      const bandCenter = 0.95 + ringBand * 0.95;
      aRadius[i] = Math.max(0.35, bandCenter + (Math.random() - 0.5) * 0.52);
      aAngle[i] = Math.random() * Math.PI * 2;
      aSize[i] = 1.6 + Math.random() * 2.4;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(dummyPos, 3));
    geo.setAttribute('aRadius', new THREE.BufferAttribute(aRadius, 1));
    geo.setAttribute('aAngle', new THREE.BufferAttribute(aAngle, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1));

    this.ringMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAssemble: { value: 0 },
        uPixelRatio: { value: this.pixelRatio },
        uRingColor: { value: this.liveColors.ring.clone() },
        uGoldColor: { value: this.liveColors.gold.clone() }
      },
      vertexShader: RING_VERTEX_SHADER,
      fragmentShader: RING_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.ringPoints = new THREE.Points(geo, this.ringMaterial);
    this.ringPoints.frustumCulled = false;
    this.scene.add(this.ringPoints);
  }

  _buildSnowAndDust() {
    const count = this.isMobile ? 900 : 1250;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      sizes[i] = 1.6 + Math.random() * 3.0;
      speeds[i] = 0.25 + Math.random() * 0.65;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    this.snowMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.pixelRatio },
        uTint: { value: this.liveColors.primary.clone() }
      },
      vertexShader: SNOW_VERTEX_SHADER,
      fragmentShader: SNOW_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.snowPoints = new THREE.Points(geo, this.snowMaterial);
    this.scene.add(this.snowPoints);
  }

  // =========================================
  // Public Control API
  // =========================================
  triggerAssembly(onComplete) {
    this.onAssemblyComplete = onComplete;
    this.assembleTarget = 1;
    this.assembleValue = 0;
    this.assembleElapsed = 0;
    this.isAssembling = true;
    this.assemblyFinished = false;
    this.controls.autoRotate = false;
  }

  resetToIntro() {
    this.assembleTarget = 0;
    this.assembleValue = 0;
    this.assembleElapsed = 0;
    this.isAssembling = false;
    this.assemblyFinished = false;
    this.cardExpanded = false;
    this.controls.autoRotate = false;
    this._setInitialCameraPosition();
  }

  setTheme(index) {
    const safeIdx = Math.max(0, Math.min(PALETTES.length - 1, index));
    this.currentThemeIndex = safeIdx;
    this.targetPalette = PALETTES[safeIdx];
    this.fx.setPalette(this.targetPalette.fireworks);
  }

  setCardExpanded(expanded) {
    this.cardExpanded = Boolean(expanded);
  }

  _clientToWorldPoint(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);

    this.camera.getWorldDirection(this.cameraDir);
    this.rayPlane.setFromNormalAndCoplanarPoint(this.cameraDir, new THREE.Vector3(0, 0.2, 0));
    this.raycaster.ray.intersectPlane(this.rayPlane, this.rayIntersect);
    return this.rayIntersect.clone();
  }

  emitTrailAtClientPoint(clientX, clientY) {
    const pt = this._clientToWorldPoint(clientX, clientY);
    this.fx.emitTrail(pt, 2);
  }

  spawnFireworkAtClientPoint(clientX, clientY) {
    const pt = this._clientToWorldPoint(clientX, clientY);
    // Check if user tapped near the top star for an extra-special crown flare
    const distToStar = pt.distanceTo(this.starGroup.position);
    if (distToStar < 1.35) {
      this.starFlareBoost = 1.0;
      this.fx.spawnFirework(this.starGroup.position.clone().add(new THREE.Vector3(0, 0.3, 0)), 1.15, true);
    } else {
      this.fx.spawnFirework(pt, 1.0, false);
    }
  }

  spawnCrownFirework() {
    this.starFlareBoost = 1.25;
    this.fx.spawnFirework(new THREE.Vector3(0, 4.15, -0.4), 1.05, true);
  }

  getDomElement() {
    return this.renderer.domElement;
  }

  _lerpThemeColors(dt) {
    const speed = Math.min(1, dt * 4.5);
    const t = this.targetPalette;

    this.liveColors.bgTop.lerp(new THREE.Color(t.bgTop), speed);
    this.liveColors.bgBottom.lerp(new THREE.Color(t.bgBottom), speed);
    this.liveColors.primary.lerp(new THREE.Color(t.primary), speed);
    this.liveColors.secondary.lerp(new THREE.Color(t.secondary), speed);
    this.liveColors.gold.lerp(new THREE.Color(t.gold), speed);
    this.liveColors.accent.lerp(new THREE.Color(t.accent), speed);
    this.liveColors.ribbonA.lerp(new THREE.Color(t.ribbonA), speed);
    this.liveColors.ribbonB.lerp(new THREE.Color(t.ribbonB), speed);
    this.liveColors.ring.lerp(new THREE.Color(t.ring), speed);
    this.liveColors.starCore.lerp(new THREE.Color(t.starCore), speed);
    this.liveColors.starGlow.lerp(new THREE.Color(t.starGlow), speed);

    this.skyMaterial.uniforms.uBgTop.value.copy(this.liveColors.bgTop);
    this.skyMaterial.uniforms.uBgBottom.value.copy(this.liveColors.bgBottom);
    this.skyMaterial.uniforms.uNebulaGlow.value.copy(this.liveColors.primary);

    this.treeMaterial.uniforms.uColorPrimary.value.copy(this.liveColors.primary);
    this.treeMaterial.uniforms.uColorSecondary.value.copy(this.liveColors.secondary);
    this.treeMaterial.uniforms.uColorGold.value.copy(this.liveColors.gold);
    this.treeMaterial.uniforms.uColorAccent.value.copy(this.liveColors.accent);

    this.ribbonMaterial.uniforms.uRibbonA.value.copy(this.liveColors.ribbonA);
    this.ribbonMaterial.uniforms.uRibbonB.value.copy(this.liveColors.ribbonB);

    this.ringMaterial.uniforms.uRingColor.value.copy(this.liveColors.ring);
    this.ringMaterial.uniforms.uGoldColor.value.copy(this.liveColors.gold);

    this.snowMaterial.uniforms.uTint.value.copy(this.liveColors.primary);
    this.bgStarsMat.uniforms.uTint.value.copy(this.liveColors.accent);

    this.starMeshMat.color.copy(this.liveColors.starCore);
    this.haloMat.uniforms.uCoreColor.value.copy(this.liveColors.starCore);
    this.haloMat.uniforms.uGlowColor.value.copy(this.liveColors.starGlow);
  }

  _handleResize() {
    const w = window.innerWidth;
    const h = Math.max(window.innerHeight, 1);
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);

    this.treeMaterial.uniforms.uPixelRatio.value = this.pixelRatio;
    this.ribbonMaterial.uniforms.uPixelRatio.value = this.pixelRatio;
    this.ringMaterial.uniforms.uPixelRatio.value = this.pixelRatio;
    this.snowMaterial.uniforms.uPixelRatio.value = this.pixelRatio;
    this.bgStarsMat.uniforms.uPixelRatio.value = this.pixelRatio;
    this.fx.setPixelRatio(this.pixelRatio);
  }

  _loop() {
    this.rafId = requestAnimationFrame(this._animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Assembly progression (3.2 seconds)
    if (this.isAssembling) {
      this.assembleElapsed += dt;
      const t = Math.min(1, this.assembleElapsed / 3.2);
      this.assembleValue = t;

      // Glide camera smoothly toward ideal framing during assembly
      const { distance, targetY } = this._getIdealFraming();
      const desiredCam = new THREE.Vector3(0, 0.85, distance);
      this.camera.position.lerp(desiredCam, Math.min(1, dt * 1.9));
      this.controls.target.y = THREE.MathUtils.lerp(this.controls.target.y, targetY, Math.min(1, dt * 2.2));

      if (t >= 1 && !this.assemblyFinished) {
        this.assemblyFinished = true;
        this.isAssembling = false;
        this.controls.autoRotate = true;
        this.spawnCrownFirework();
        if (typeof this.onAssemblyComplete === 'function') {
          this.onAssemblyComplete();
        }
      }
    } else if (this.assemblyFinished) {
      // Smoothly adjust vertical target when greeting card expands/collapses
      const { targetY } = this._getIdealFraming();
      this.controls.target.y = THREE.MathUtils.lerp(
        this.controls.target.y,
        targetY,
        Math.min(1, dt * 3.0)
      );
    }

    // Star topper reveal & billboard halo
    const starReveal = THREE.MathUtils.smoothstep(this.assembleValue, 0.72, 1.0);
    this.starFlareBoost = Math.max(0, this.starFlareBoost - dt * 1.6);
    this.starMeshMat.opacity = starReveal;
    this.starMesh.scale.setScalar(0.15 + starReveal * 0.85 + this.starFlareBoost * 0.16);
    this.starMesh.rotation.y = elapsed * 0.85;

    this.haloMesh.lookAt(this.camera.position);
    this.haloMat.uniforms.uTime.value = elapsed;
    this.haloMat.uniforms.uIntensity.value = starReveal * (1.0 + this.starFlareBoost * 0.9);

    // Update shader uniforms
    this.skyMaterial.uniforms.uTime.value = elapsed;
    this.treeMaterial.uniforms.uTime.value = elapsed;
    this.treeMaterial.uniforms.uAssemble.value = this.assembleValue;
    this.ribbonMaterial.uniforms.uTime.value = elapsed;
    this.ribbonMaterial.uniforms.uAssemble.value = this.assembleValue;
    this.ringMaterial.uniforms.uTime.value = elapsed;
    this.ringMaterial.uniforms.uAssemble.value = this.assembleValue;
    this.snowMaterial.uniforms.uTime.value = elapsed;
    this.bgStarsMat.uniforms.uTime.value = elapsed;

    this._lerpThemeColors(dt);
    this.fx.update(dt, elapsed);
    this.controls.update();
    this.composer.render();
  }

  dispose() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    this.controls.dispose();
    this.fx.dispose();
    this.renderer.dispose();
  }
}
