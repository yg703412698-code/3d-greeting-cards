import * as THREE from 'three';

const SPARK_VERTEX_SHADER = /* glsl */ `
  attribute float aLife;
  attribute float aMaxLife;
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aTwinkle;

  uniform float uPixelRatio;
  uniform float uTime;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float progress = clamp(1.0 - (aLife / max(aMaxLife, 0.001)), 0.0, 1.0);
    float fadeIn = smoothstep(0.0, 0.08, progress);
    float fadeOut = pow(1.0 - progress, 1.65);
    float sparkle = 0.75 + 0.25 * sin(uTime * 18.0 + aTwinkle);

    vColor = aColor;
    vAlpha = aLife > 0.0 ? fadeIn * fadeOut * sparkle : 0.0;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float sizeFactor = mix(1.15, 0.35, progress);
    gl_PointSize = aLife > 0.0
      ? clamp(aSize * sizeFactor * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0)), 1.5, 48.0)
      : 0.0;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SPARK_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.005) discard;
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;

    float core = pow(1.0 - d, 2.4);
    vec3 col = mix(vColor, vec3(1.0, 0.98, 1.0), core * 0.48);
    gl_FragColor = vec4(col, core * vAlpha * 0.85);
  }
`;

export class FireworksAndTrail {
  constructor(scene, initialFireworkHexes) {
    this.scene = scene;
    this.paletteColors = initialFireworkHexes.map((hex) => new THREE.Color(hex));

    // --- 1. Fingertip Stardust Trail Pool ---
    this.trailCount = 260;
    this.trailCursor = 0;
    this.trailPositions = new Float32Array(this.trailCount * 3);
    this.trailVelocities = new Float32Array(this.trailCount * 3);
    this.trailLife = new Float32Array(this.trailCount);
    this.trailMaxLife = new Float32Array(this.trailCount);
    this.trailSize = new Float32Array(this.trailCount);
    this.trailColors = new Float32Array(this.trailCount * 3);
    this.trailTwinkle = new Float32Array(this.trailCount);

    for (let i = 0; i < this.trailCount; i += 1) {
      this.trailMaxLife[i] = 1.0;
      this.trailTwinkle[i] = Math.random() * Math.PI * 2;
    }

    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(this.trailPositions, 3));
    trailGeo.setAttribute('aLife', new THREE.BufferAttribute(this.trailLife, 1));
    trailGeo.setAttribute('aMaxLife', new THREE.BufferAttribute(this.trailMaxLife, 1));
    trailGeo.setAttribute('aSize', new THREE.BufferAttribute(this.trailSize, 1));
    trailGeo.setAttribute('aColor', new THREE.BufferAttribute(this.trailColors, 3));
    trailGeo.setAttribute('aTwinkle', new THREE.BufferAttribute(this.trailTwinkle, 1));

    this.trailMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uTime: { value: 0 }
      },
      vertexShader: SPARK_VERTEX_SHADER,
      fragmentShader: SPARK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.trailPoints = new THREE.Points(trailGeo, this.trailMaterial);
    this.trailPoints.frustumCulled = false;
    this.scene.add(this.trailPoints);

    // --- 2. Multi-Burst 3D Particle Fireworks Pool ---
    this.maxBursts = 6;
    this.particlesPerBurst = 240;
    this.fwCount = this.maxBursts * this.particlesPerBurst;
    this.burstCursor = 0;

    this.fwPositions = new Float32Array(this.fwCount * 3);
    this.fwVelocities = new Float32Array(this.fwCount * 3);
    this.fwLife = new Float32Array(this.fwCount);
    this.fwMaxLife = new Float32Array(this.fwCount);
    this.fwSize = new Float32Array(this.fwCount);
    this.fwColors = new Float32Array(this.fwCount * 3);
    this.fwTwinkle = new Float32Array(this.fwCount);

    for (let i = 0; i < this.fwCount; i += 1) {
      this.fwMaxLife[i] = 1.0;
      this.fwTwinkle[i] = Math.random() * Math.PI * 2;
    }

    const fwGeo = new THREE.BufferGeometry();
    fwGeo.setAttribute('position', new THREE.BufferAttribute(this.fwPositions, 3));
    fwGeo.setAttribute('aLife', new THREE.BufferAttribute(this.fwLife, 1));
    fwGeo.setAttribute('aMaxLife', new THREE.BufferAttribute(this.fwMaxLife, 1));
    fwGeo.setAttribute('aSize', new THREE.BufferAttribute(this.fwSize, 1));
    fwGeo.setAttribute('aColor', new THREE.BufferAttribute(this.fwColors, 3));
    fwGeo.setAttribute('aTwinkle', new THREE.BufferAttribute(this.fwTwinkle, 1));

    this.fwMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uTime: { value: 0 }
      },
      vertexShader: SPARK_VERTEX_SHADER,
      fragmentShader: SPARK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.fwPoints = new THREE.Points(fwGeo, this.fwMaterial);
    this.fwPoints.frustumCulled = false;
    this.scene.add(this.fwPoints);
  }

  setPalette(hexList) {
    this.paletteColors = hexList.map((hex) => new THREE.Color(hex));
  }

  setPixelRatio(ratio) {
    this.trailMaterial.uniforms.uPixelRatio.value = ratio;
    this.fwMaterial.uniforms.uPixelRatio.value = ratio;
  }

  emitTrail(worldPos, count = 3) {
    for (let k = 0; k < count; k += 1) {
      const idx = this.trailCursor;
      this.trailCursor = (this.trailCursor + 1) % this.trailCount;

      const i3 = idx * 3;
      const jitter = 0.14;
      this.trailPositions[i3] = worldPos.x + (Math.random() - 0.5) * jitter;
      this.trailPositions[i3 + 1] = worldPos.y + (Math.random() - 0.5) * jitter;
      this.trailPositions[i3 + 2] = worldPos.z + (Math.random() - 0.5) * jitter;

      this.trailVelocities[i3] = (Math.random() - 0.5) * 0.65;
      this.trailVelocities[i3 + 1] = 0.25 + Math.random() * 0.6;
      this.trailVelocities[i3 + 2] = (Math.random() - 0.5) * 0.65;

      const maxLife = 0.55 + Math.random() * 0.45;
      this.trailLife[idx] = maxLife;
      this.trailMaxLife[idx] = maxLife;
      this.trailSize[idx] = 4.2 + Math.random() * 4.5;

      const col = this.paletteColors[Math.floor(Math.random() * this.paletteColors.length)];
      this.trailColors[i3] = col.r;
      this.trailColors[i3 + 1] = col.g;
      this.trailColors[i3 + 2] = col.b;
    }

    this.trailPoints.geometry.attributes.position.needsUpdate = true;
    this.trailPoints.geometry.attributes.aLife.needsUpdate = true;
    this.trailPoints.geometry.attributes.aMaxLife.needsUpdate = true;
    this.trailPoints.geometry.attributes.aSize.needsUpdate = true;
    this.trailPoints.geometry.attributes.aColor.needsUpdate = true;
  }

  spawnFirework(origin, scale = 1.0, forceHeart = false) {
    const startIdx = this.burstCursor * this.particlesPerBurst;
    this.burstCursor = (this.burstCursor + 1) % this.maxBursts;

    const primaryColor = this.paletteColors[Math.floor(Math.random() * this.paletteColors.length)];
    const secondaryColor =
      this.paletteColors[Math.floor(Math.random() * this.paletteColors.length)];
    const isHeart = forceHeart || Math.random() < 0.3;

    for (let i = 0; i < this.particlesPerBurst; i += 1) {
      const idx = startIdx + i;
      const i3 = idx * 3;

      this.fwPositions[i3] = origin.x;
      this.fwPositions[i3 + 1] = origin.y;
      this.fwPositions[i3 + 2] = origin.z;

      let vx;
      let vy;
      let vz;

      if (isHeart && i < this.particlesPerBurst * 0.72) {
        // 3D tilted romantic heart firework outline
        const t = (i / (this.particlesPerBurst * 0.72)) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy =
          13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t);
        const spread = (0.17 + Math.random() * 0.035) * scale;
        vx = hx * spread;
        vy = hy * spread + 0.6;
        vz = (Math.random() - 0.5) * 1.1 * scale;
      } else {
        // Dual-layer spherical chrysanthemum burst
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const isInner = i % 3 === 0;
        const speed = (isInner ? 1.5 + Math.random() * 1.4 : 2.6 + Math.random() * 2.4) * scale;
        vx = Math.sin(phi) * Math.cos(theta) * speed;
        vy = Math.cos(phi) * speed + 0.7;
        vz = Math.sin(phi) * Math.sin(theta) * speed;
      }

      this.fwVelocities[i3] = vx;
      this.fwVelocities[i3 + 1] = vy;
      this.fwVelocities[i3 + 2] = vz;

      const life = 1.35 + Math.random() * 0.9;
      this.fwLife[idx] = life;
      this.fwMaxLife[idx] = life;
      this.fwSize[idx] = 4.6 + Math.random() * 5.2;

      const col = Math.random() < 0.6 ? primaryColor : secondaryColor;
      this.fwColors[i3] = col.r;
      this.fwColors[i3 + 1] = col.g;
      this.fwColors[i3 + 2] = col.b;
    }

    this.fwPoints.geometry.attributes.position.needsUpdate = true;
    this.fwPoints.geometry.attributes.aLife.needsUpdate = true;
    this.fwPoints.geometry.attributes.aMaxLife.needsUpdate = true;
    this.fwPoints.geometry.attributes.aSize.needsUpdate = true;
    this.fwPoints.geometry.attributes.aColor.needsUpdate = true;
  }

  update(dt, elapsedTime) {
    this.trailMaterial.uniforms.uTime.value = elapsedTime;
    this.fwMaterial.uniforms.uTime.value = elapsedTime;

    // Update trail particles
    let trailActive = false;
    for (let i = 0; i < this.trailCount; i += 1) {
      if (this.trailLife[i] > 0) {
        trailActive = true;
        this.trailLife[i] = Math.max(0, this.trailLife[i] - dt);
        const i3 = i * 3;
        this.trailPositions[i3] += this.trailVelocities[i3] * dt;
        this.trailPositions[i3 + 1] += this.trailVelocities[i3 + 1] * dt;
        this.trailPositions[i3 + 2] += this.trailVelocities[i3 + 2] * dt;
        this.trailVelocities[i3] *= 0.96;
        this.trailVelocities[i3 + 1] *= 0.96;
        this.trailVelocities[i3 + 2] *= 0.96;
      }
    }
    if (trailActive) {
      this.trailPoints.geometry.attributes.position.needsUpdate = true;
      this.trailPoints.geometry.attributes.aLife.needsUpdate = true;
    }

    // Update firework particles
    let fwActive = false;
    const drag = Math.pow(0.28, dt);
    const gravity = -2.15 * dt;
    for (let i = 0; i < this.fwCount; i += 1) {
      if (this.fwLife[i] > 0) {
        fwActive = true;
        this.fwLife[i] = Math.max(0, this.fwLife[i] - dt);
        const i3 = i * 3;
        this.fwVelocities[i3] *= drag;
        this.fwVelocities[i3 + 1] = this.fwVelocities[i3 + 1] * drag + gravity;
        this.fwVelocities[i3 + 2] *= drag;

        this.fwPositions[i3] += this.fwVelocities[i3] * dt;
        this.fwPositions[i3 + 1] += this.fwVelocities[i3 + 1] * dt;
        this.fwPositions[i3 + 2] += this.fwVelocities[i3 + 2] * dt;
      }
    }
    if (fwActive) {
      this.fwPoints.geometry.attributes.position.needsUpdate = true;
      this.fwPoints.geometry.attributes.aLife.needsUpdate = true;
    }
  }

  dispose() {
    this.trailPoints.geometry.dispose();
    this.trailMaterial.dispose();
    this.fwPoints.geometry.dispose();
    this.fwMaterial.dispose();
  }
}
