import{e as d,h as A,i as c,g as M,j as x,k as E,S as Ut,P as Yt,W as jt,A as Xt,E as Jt,R as qt,U as Kt,V as st,O as $t,a as Qt,b as Zt,c as te,d as R,C as ee,f as ie,B as se,M as K,G as oe,n as ae,l as ne,m as $,F as re}from"./OutputPass-wnCqMKgY.js";const g={to:"闪闪发光的你",msg:`愿这棵由万千星尘汇聚的圣诞树，
照亮你岁末的每一个夜晚。
圣诞喜乐，2027 万事胜意，
新的一年我们继续并肩看遍星河！`,from:"惦记你的朋友",theme:0,titleMode:0},P=[{id:"nebula",name:"玫瑰粉金",swatch:"linear-gradient(135deg, #ff5fa2, #ffe29a, #8b6cff)",bgTop:"#050210",bgBottom:"#160830",primary:"#ff5fa2",secondary:"#9670ff",gold:"#ffe29a",accent:"#6be8ff",ribbonA:"#ffe099",ribbonB:"#ff88cb",ring:"#c682ff",starCore:"#fff6db",starGlow:"#ff96ce",cssAccent:"#ff8ac4",cssAccentSoft:"#ffe29a",cssGlow:"rgba(255, 110, 180, 0.36)",fireworks:["#ff6eb4","#ffe29a","#a582ff","#6be8ff","#ffb8dc"]},{id:"aurora",name:"极光冰蓝",swatch:"linear-gradient(135deg, #5cf2ff, #4c8dff, #b47cff)",bgTop:"#020612",bgBottom:"#0a1b3d",primary:"#5cf2ff",secondary:"#4c8dff",gold:"#e8f8ff",accent:"#ba82ff",ribbonA:"#8cf8ff",ribbonB:"#c594ff",ring:"#68b4ff",starCore:"#f2fcff",starGlow:"#78e6ff",cssAccent:"#7ceeff",cssAccentSoft:"#d8f6ff",cssGlow:"rgba(92, 242, 255, 0.34)",fireworks:["#5cf2ff","#7aa7ff","#c58fff","#eef9ff","#53ffd8"]},{id:"emerald",name:"森绿暖金",swatch:"linear-gradient(135deg, #19c37d, #ffd166, #ff4d6d)",bgTop:"#030a08",bgBottom:"#0a2219",primary:"#1ec87f",secondary:"#0d8a55",gold:"#ffd166",accent:"#ff5c7a",ribbonA:"#ffe18c",ribbonB:"#ff9e64",ring:"#d8b05c",starCore:"#fff7de",starGlow:"#ffd166",cssAccent:"#ffd97d",cssAccentSoft:"#ffe8a8",cssGlow:"rgba(255, 209, 102, 0.34)",fireworks:["#ffd166","#2ee59d","#ff5c7a","#fff3d1","#ff9e64"]}],L=[{id:"dual",label:"双旦联动",main:"Merry Christmas",sub:"& HAPPY NEW YEAR 2027"},{id:"xmas",label:"纯粹圣诞",main:"Merry Christmas",sub:"STARLIGHT WISHES FOR YOU"},{id:"ny",label:"跨年迎新",main:"Happy New Year",sub:"WELCOME TO A BRIGHT 2027"}],ft={0:[`愿这棵由万千星尘汇聚的圣诞树，
照亮你岁末的每一个夜晚。
圣诞喜乐，2027 万事胜意，
新的一年我们继续并肩看遍星河！`,`铃铛响起，旧岁温柔落幕。
把冬日最浪漫的星光送给你，
愿你圣诞有惊喜，跨年有烟火，
2027 每一天都自由、炽热、闪闪发光！`,`这一年辛苦啦，谢谢你一直都在。
送你一棵永不凋落的星尘圣诞树，
祝你平安喜乐，钱包鼓鼓，
2027 所有心愿都能如期而至！`],1:[`窗外或许没有落雪，
但想把一整片浪漫星河送给你。
愿你的圣诞夜温暖又松弛，
Merry Christmas，永远平安喜乐！`,`驯鹿穿过夜空，星尘落在树梢。
祝你圣诞快乐，不止今天，
愿此后岁岁年年，
都有好心情、好天气和好运气撞满怀！`,`点亮这棵专属星尘圣诞树，
替我把温柔与好运装进礼物盒。
圣诞快乐呀，愿你被世界温柔偏爱，
眼里有星光，心里常欢喜！`],2:[`星河滚烫，2027 如约而至。
愿你在新的一年里所行皆坦途，
所遇皆温柔，所念皆如愿，
我们继续一起去更大的世界闪闪发光！`,`把 2026 的烦恼都交给风雪，
把最亮的新年烟火留给此刻的你。
祝你 2027 暴富、暴美、超开心，
每一天都比昨天更靠近梦想！`,`岁末星光为你而亮，
新年的第一份好运正在派送。
祝你 2027 身体健康、万事胜意，
平安顺遂，永远做自由快乐的大人！`]};function pt(s,t,e,i){const a=Number.parseInt(s,10);return Number.isNaN(a)?i:Math.min(e,Math.max(t,a))}function Q(s,t,e){if(typeof s!="string")return e;const i=s.replace(/\r\n/g,`
`).trim();return i?i.slice(0,t):e}function F(s={}){return{to:Q(s.to,24,g.to),msg:Q(s.msg,220,g.msg),from:Q(s.from,24,g.from),theme:pt(s.theme,0,P.length-1,g.theme),titleMode:pt(s.titleMode,0,L.length-1,g.titleMode)}}function le(s){let t="";for(let i=0;i<s.length;i+=1)t+=String.fromCharCode(s[i]);return(typeof btoa=="function"?btoa(t):Buffer.from(s).toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function ce(s){const t=s.replace(/-/g,"+").replace(/_/g,"/"),e=(4-t.length%4)%4,i=t+"=".repeat(e);if(typeof atob=="function"){const a=atob(i),o=new Uint8Array(a.length);for(let n=0;n<a.length;n+=1)o[n]=a.charCodeAt(n);return o}return new Uint8Array(Buffer.from(i,"base64"))}function he(s){const t=F(s),e=[t.to,t.msg,t.from,t.theme,t.titleMode],i=JSON.stringify(e),a=new TextEncoder().encode(i);return le(a)}function ue(s=""){try{const t=new URLSearchParams(s),e=t.get("c");if(e){const i=ce(e),a=new TextDecoder().decode(i),o=JSON.parse(a);if(Array.isArray(o))return F({to:o[0],msg:o[1],from:o[2],theme:o[3],titleMode:o[4]});if(o&&typeof o=="object")return F(o)}if(t.has("to")||t.has("msg")||t.has("from")||t.has("t")||t.has("h"))return F({to:t.get("to")??g.to,msg:t.get("msg")??g.msg,from:t.get("from")??g.from,theme:t.get("t")??g.theme,titleMode:t.get("h")??g.titleMode})}catch{}return{...g}}function At(s,t){const e=new URL(t);return e.search="",e.hash="",e.searchParams.set("c",he(s)),e.toString()}const N={C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,Bb3:233.08,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,Bb4:466.16,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,Bb5:932.33,B5:987.77,C6:1046.5,D6:1174.66,E6:1318.51,F6:1396.91,G6:1567.98,A6:1760},bt=[{beat:0,m:"C5",h:["F3","C4"],dur:1},{beat:1,m:"F5",h:["F3","A3","C4"],dur:1},{beat:2,m:"F5",dur:.5},{beat:2.5,m:"G5",dur:.5},{beat:3,m:"F5",dur:.5},{beat:3.5,m:"E5",dur:.5},{beat:4,m:"D5",h:["Bb3","F4"],dur:1},{beat:5,m:"D5",h:["Bb3","D4"],dur:1},{beat:6,m:"D5",dur:1},{beat:7,m:"G5",h:["G3","D4","Bb4"],dur:1},{beat:8,m:"G5",dur:.5},{beat:8.5,m:"A5",dur:.5},{beat:9,m:"G5",dur:.5},{beat:9.5,m:"F5",dur:.5},{beat:10,m:"E5",h:["C4","G4"],dur:1},{beat:11,m:"C5",h:["C4","E4"],dur:1},{beat:12,m:"C5",dur:1},{beat:13,m:"A5",h:["A3","E4","C5"],dur:1},{beat:14,m:"A5",dur:.5},{beat:14.5,m:"Bb5",dur:.5},{beat:15,m:"A5",dur:.5},{beat:15.5,m:"G5",dur:.5},{beat:16,m:"F5",h:["D4","A4"],dur:1},{beat:17,m:"D5",h:["Bb3","F4"],dur:1},{beat:18,m:"C5",dur:.5},{beat:18.5,m:"C5",dur:.5},{beat:19,m:"D5",h:["G3","D4","Bb4"],dur:1},{beat:20,m:"G5",h:["C4","G4"],dur:1},{beat:21,m:"E5",h:["C4","Bb4"],dur:1},{beat:22,m:"F5",h:["F3","C4","A4"],dur:2.2},{beat:24.5,m:"C6",dur:.5},{beat:25,m:"A5",dur:.5},{beat:25.5,m:"F5",dur:.5},{beat:26.5,m:"C5",dur:1},{beat:27.5,m:"F5",h:["F3","C4","A4"],dur:1.5},{beat:29,m:"F5",dur:.5},{beat:29.5,m:"F5",dur:1},{beat:30.5,m:"A5",h:["F3","C4"],dur:1},{beat:31.5,m:"G5",h:["C4","G4","Bb4"],dur:1.5},{beat:33,m:"F5",dur:.5},{beat:33.5,m:"G5",dur:1},{beat:34.5,m:"A5",h:["C4","E4"],dur:1},{beat:35.5,m:"F5",h:["D4","A4"],dur:1.5},{beat:37,m:"F5",dur:.5},{beat:37.5,m:"A5",h:["F3","C4"],dur:1},{beat:38.5,m:"C6",dur:1},{beat:39.5,m:"D6",h:["Bb3","F4","Bb4"],dur:2.5},{beat:42,m:"D6",dur:1},{beat:43,m:"C6",h:["F3","C4","A4"],dur:1.5},{beat:44.5,m:"A5",dur:.5},{beat:45,m:"A5",dur:1},{beat:46,m:"F5",h:["D4","A4"],dur:1},{beat:47,m:"G5",h:["G3","D4","Bb4"],dur:1.5},{beat:48.5,m:"F5",dur:.5},{beat:49,m:"G5",h:["C4","G4"],dur:1},{beat:50,m:"A5",dur:.5},{beat:50.5,m:"G5",dur:.5},{beat:51,m:"F5",h:["Bb3","F4"],dur:1.5},{beat:52.5,m:"D5",dur:.5},{beat:53,m:"D5",h:["G3","D4"],dur:1},{beat:54,m:"C5",h:["C4","G4"],dur:1},{beat:55,m:"F5",h:["F3","C4","A4","C5"],dur:3}],de=59,me=94,Z=60/me;class fe{constructor(){this.ctx=null,this.masterGain=null,this.dryGain=null,this.wetGain=null,this.muted=!1,this.started=!1,this.timerId=null,this.nextLoopStart=0,this.noteCursor=0,this._onVisibilityChange=this._handleVisibilityChange.bind(this),document.addEventListener("visibilitychange",this._onVisibilityChange)}_initContext(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination),this.dryGain=this.ctx.createGain(),this.dryGain.gain.value=.68,this.dryGain.connect(this.masterGain);const e=this.ctx.createConvolver();e.buffer=this._createReverbImpulse(2.2,2.8);const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=3400,this.wetGain=this.ctx.createGain(),this.wetGain.gain.value=.42,this.wetGain.connect(e),e.connect(i),i.connect(this.masterGain)}_createReverbImpulse(t,e){const i=this.ctx.sampleRate,a=Math.floor(i*t),o=this.ctx.createBuffer(2,a,i);for(let n=0;n<2;n+=1){const l=o.getChannelData(n);let r=0;for(let h=0;h<a;h+=1){const u=Math.pow(1-h/a,e),f=Math.random()*2-1;r=r*.45+f*.55,l[h]=r*u*.45}}return o}unlockAndPlay(){this._initContext(),this.ctx&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started||(this.started=!0,this.noteCursor=0,this.nextLoopStart=this.ctx.currentTime+.55,this._startScheduler()))}_startScheduler(){this.timerId&&clearInterval(this.timerId);const t=.25;this.timerId=setInterval(()=>{if(!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;for(;;){const i=bt[this.noteCursor],a=this.nextLoopStart+i.beat*Z;if(a>e+t)break;a>=e-.05&&(this._playCelestaNote(N[i.m],a,.22,i.dur*Z+1.4),i.h&&i.h.forEach((o,n)=>{const l=N[o];l&&this._playWarmHarp(l,a+n*.032,.095,2.3)})),this.noteCursor+=1,this.noteCursor>=bt.length&&(this.noteCursor=0,this.nextLoopStart+=de*Z)}},65)}_playCelestaNote(t,e,i,a){if(!this.ctx||!t)return;const o=e+a,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(t,e);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+.006),l.gain.exponentialRampToValueAtTime(1e-4,o);const r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(t*2,e);const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(i*.18,e+.004),h.gain.exponentialRampToValueAtTime(1e-4,e+Math.min(.65,a*.45));const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(t*5.04,e);const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,e),f.gain.linearRampToValueAtTime(i*.06,e+.002),f.gain.exponentialRampToValueAtTime(1e-4,e+.075),n.connect(l),r.connect(h),u.connect(f),l.connect(this.dryGain),l.connect(this.wetGain),h.connect(this.dryGain),h.connect(this.wetGain),f.connect(this.dryGain),n.start(e),r.start(e),u.start(e),n.stop(o+.02),r.stop(e+.72),u.stop(e+.1)}_playWarmHarp(t,e,i,a){if(!this.ctx||!t)return;const o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(t,e);const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(i,e+.018),n.gain.exponentialRampToValueAtTime(1e-4,e+a),o.connect(n),n.connect(this.dryGain),n.connect(this.wetGain),o.start(e),o.stop(e+a+.02)}playIgniteGlissando(){if(this._initContext(),!this.ctx||this.muted)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const t=["F5","G5","A5","C6","D6","F6","A6"],e=this.ctx.currentTime+.02;t.forEach((i,a)=>{this._playCelestaNote(N[i],e+a*.085,.16,1.85)})}playFireworkChime(){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const t=["C6","D6","E6","F6","G6","A6"],e=this.ctx.currentTime,i=3;for(let a=0;a<i;a+=1){const o=t[Math.floor(Math.random()*t.length)];this._playCelestaNote(N[o],e+a*.045,.095,1.15)}}toggleMute(){if(this.muted=!this.muted,this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.muted?0:.72,t,.06),!this.muted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}return this.muted}isMuted(){return this.muted}_handleVisibilityChange(){!this.ctx||!this.started||(document.hidden?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):!this.muted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}dispose(){document.removeEventListener("visibilitychange",this._onVisibilityChange),this.timerId&&clearInterval(this.timerId),this.ctx&&this.ctx.close().catch(()=>{})}}const wt=`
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
`,gt=`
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
`;class pe{constructor(t,e){this.scene=t,this.paletteColors=e.map(o=>new d(o)),this.trailCount=260,this.trailCursor=0,this.trailPositions=new Float32Array(this.trailCount*3),this.trailVelocities=new Float32Array(this.trailCount*3),this.trailLife=new Float32Array(this.trailCount),this.trailMaxLife=new Float32Array(this.trailCount),this.trailSize=new Float32Array(this.trailCount),this.trailColors=new Float32Array(this.trailCount*3),this.trailTwinkle=new Float32Array(this.trailCount);for(let o=0;o<this.trailCount;o+=1)this.trailMaxLife[o]=1,this.trailTwinkle[o]=Math.random()*Math.PI*2;const i=new A;i.setAttribute("position",new c(this.trailPositions,3)),i.setAttribute("aLife",new c(this.trailLife,1)),i.setAttribute("aMaxLife",new c(this.trailMaxLife,1)),i.setAttribute("aSize",new c(this.trailSize,1)),i.setAttribute("aColor",new c(this.trailColors,3)),i.setAttribute("aTwinkle",new c(this.trailTwinkle,1)),this.trailMaterial=new M({uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0}},vertexShader:wt,fragmentShader:gt,transparent:!0,depthWrite:!1,blending:x}),this.trailPoints=new E(i,this.trailMaterial),this.trailPoints.frustumCulled=!1,this.scene.add(this.trailPoints),this.maxBursts=6,this.particlesPerBurst=240,this.fwCount=this.maxBursts*this.particlesPerBurst,this.burstCursor=0,this.fwPositions=new Float32Array(this.fwCount*3),this.fwVelocities=new Float32Array(this.fwCount*3),this.fwLife=new Float32Array(this.fwCount),this.fwMaxLife=new Float32Array(this.fwCount),this.fwSize=new Float32Array(this.fwCount),this.fwColors=new Float32Array(this.fwCount*3),this.fwTwinkle=new Float32Array(this.fwCount);for(let o=0;o<this.fwCount;o+=1)this.fwMaxLife[o]=1,this.fwTwinkle[o]=Math.random()*Math.PI*2;const a=new A;a.setAttribute("position",new c(this.fwPositions,3)),a.setAttribute("aLife",new c(this.fwLife,1)),a.setAttribute("aMaxLife",new c(this.fwMaxLife,1)),a.setAttribute("aSize",new c(this.fwSize,1)),a.setAttribute("aColor",new c(this.fwColors,3)),a.setAttribute("aTwinkle",new c(this.fwTwinkle,1)),this.fwMaterial=new M({uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0}},vertexShader:wt,fragmentShader:gt,transparent:!0,depthWrite:!1,blending:x}),this.fwPoints=new E(a,this.fwMaterial),this.fwPoints.frustumCulled=!1,this.scene.add(this.fwPoints)}setPalette(t){this.paletteColors=t.map(e=>new d(e))}setPixelRatio(t){this.trailMaterial.uniforms.uPixelRatio.value=t,this.fwMaterial.uniforms.uPixelRatio.value=t}emitTrail(t,e=3){for(let i=0;i<e;i+=1){const a=this.trailCursor;this.trailCursor=(this.trailCursor+1)%this.trailCount;const o=a*3,n=.14;this.trailPositions[o]=t.x+(Math.random()-.5)*n,this.trailPositions[o+1]=t.y+(Math.random()-.5)*n,this.trailPositions[o+2]=t.z+(Math.random()-.5)*n,this.trailVelocities[o]=(Math.random()-.5)*.65,this.trailVelocities[o+1]=.25+Math.random()*.6,this.trailVelocities[o+2]=(Math.random()-.5)*.65;const l=.55+Math.random()*.45;this.trailLife[a]=l,this.trailMaxLife[a]=l,this.trailSize[a]=4.2+Math.random()*4.5;const r=this.paletteColors[Math.floor(Math.random()*this.paletteColors.length)];this.trailColors[o]=r.r,this.trailColors[o+1]=r.g,this.trailColors[o+2]=r.b}this.trailPoints.geometry.attributes.position.needsUpdate=!0,this.trailPoints.geometry.attributes.aLife.needsUpdate=!0,this.trailPoints.geometry.attributes.aMaxLife.needsUpdate=!0,this.trailPoints.geometry.attributes.aSize.needsUpdate=!0,this.trailPoints.geometry.attributes.aColor.needsUpdate=!0}spawnFirework(t,e=1,i=!1){const a=this.burstCursor*this.particlesPerBurst;this.burstCursor=(this.burstCursor+1)%this.maxBursts;const o=this.paletteColors[Math.floor(Math.random()*this.paletteColors.length)],n=this.paletteColors[Math.floor(Math.random()*this.paletteColors.length)],l=i||Math.random()<.3;for(let r=0;r<this.particlesPerBurst;r+=1){const h=a+r,u=h*3;this.fwPositions[u]=t.x,this.fwPositions[u+1]=t.y,this.fwPositions[u+2]=t.z;let f,p,b;if(l&&r<this.particlesPerBurst*.72){const C=r/(this.particlesPerBurst*.72)*Math.PI*2,S=16*Math.pow(Math.sin(C),3),H=13*Math.cos(C)-5*Math.cos(2*C)-2*Math.cos(3*C)-Math.cos(4*C),w=(.17+Math.random()*.035)*e;f=S*w,p=H*w+.6,b=(Math.random()-.5)*1.1*e}else{const C=Math.random()*Math.PI*2,S=Math.acos(2*Math.random()-1),w=(r%3===0?1.5+Math.random()*1.4:2.6+Math.random()*2.4)*e;f=Math.sin(S)*Math.cos(C)*w,p=Math.cos(S)*w+.7,b=Math.sin(S)*Math.sin(C)*w}this.fwVelocities[u]=f,this.fwVelocities[u+1]=p,this.fwVelocities[u+2]=b;const y=1.35+Math.random()*.9;this.fwLife[h]=y,this.fwMaxLife[h]=y,this.fwSize[h]=4.6+Math.random()*5.2;const v=Math.random()<.6?o:n;this.fwColors[u]=v.r,this.fwColors[u+1]=v.g,this.fwColors[u+2]=v.b}this.fwPoints.geometry.attributes.position.needsUpdate=!0,this.fwPoints.geometry.attributes.aLife.needsUpdate=!0,this.fwPoints.geometry.attributes.aMaxLife.needsUpdate=!0,this.fwPoints.geometry.attributes.aSize.needsUpdate=!0,this.fwPoints.geometry.attributes.aColor.needsUpdate=!0}update(t,e){this.trailMaterial.uniforms.uTime.value=e,this.fwMaterial.uniforms.uTime.value=e;let i=!1;for(let l=0;l<this.trailCount;l+=1)if(this.trailLife[l]>0){i=!0,this.trailLife[l]=Math.max(0,this.trailLife[l]-t);const r=l*3;this.trailPositions[r]+=this.trailVelocities[r]*t,this.trailPositions[r+1]+=this.trailVelocities[r+1]*t,this.trailPositions[r+2]+=this.trailVelocities[r+2]*t,this.trailVelocities[r]*=.96,this.trailVelocities[r+1]*=.96,this.trailVelocities[r+2]*=.96}i&&(this.trailPoints.geometry.attributes.position.needsUpdate=!0,this.trailPoints.geometry.attributes.aLife.needsUpdate=!0);let a=!1;const o=Math.pow(.28,t),n=-2.15*t;for(let l=0;l<this.fwCount;l+=1)if(this.fwLife[l]>0){a=!0,this.fwLife[l]=Math.max(0,this.fwLife[l]-t);const r=l*3;this.fwVelocities[r]*=o,this.fwVelocities[r+1]=this.fwVelocities[r+1]*o+n,this.fwVelocities[r+2]*=o,this.fwPositions[r]+=this.fwVelocities[r]*t,this.fwPositions[r+1]+=this.fwVelocities[r+1]*t,this.fwPositions[r+2]+=this.fwVelocities[r+2]*t}a&&(this.fwPoints.geometry.attributes.position.needsUpdate=!0,this.fwPoints.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.trailPoints.geometry.dispose(),this.trailMaterial.dispose(),this.fwPoints.geometry.dispose(),this.fwMaterial.dispose()}}const be=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,we=`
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
`,ge=`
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
`,ve=`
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
`,Ce=`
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
`,ye=`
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
`,Me=`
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
`,xe=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.01) discard;
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float falloff = pow(1.0 - d, 2.2);
    gl_FragColor = vec4(vColor, falloff * vAlpha * 0.56);
  }
`,vt=`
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
`,Ct=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float falloff = pow(1.0 - d, 2.0);
    gl_FragColor = vec4(vColor, falloff * vAlpha * 0.55);
  }
`,Ae=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Pe=`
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
`;function Te(s=.48,t=.21,e=.17){const i=[];for(let r=0;r<10;r+=1){const h=r%2===0?s:t,u=r*Math.PI/5+Math.PI/2;i.push(new st(Math.cos(u)*h,Math.sin(u)*h))}const a=[],o=[0,0,e],n=[0,0,-e];for(let r=0;r<10;r+=1){const h=i[r],u=i[(r+1)%10];a.push(...o,h.x,h.y,0,u.x,u.y,0),a.push(...n,u.x,u.y,0,h.x,h.y,0)}const l=new A;return l.setAttribute("position",new re(a,3)),l.computeVertexNormals(),l}class Se{constructor(t,e=0){this.container=t,this.isMobile=window.innerWidth<768,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.assembleTarget=0,this.assembleValue=0,this.assembleElapsed=0,this.isAssembling=!1,this.assemblyFinished=!1,this.cardExpanded=!1,this.starFlareBoost=0,this.currentThemeIndex=e,this.targetPalette=P[e]||P[0],this.liveColors=this._createColorSet(this.targetPalette),this.scene=new Ut,this.camera=new Yt(46,window.innerWidth/window.innerHeight,.1,160),this.renderer=new jt({antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.toneMapping=Xt,this.renderer.toneMappingExposure=1.06,this.container.appendChild(this.renderer.domElement),this.composer=new Jt(this.renderer),this.composer.addPass(new qt(this.scene,this.camera)),this.bloomPass=new Kt(new st(window.innerWidth,window.innerHeight),.88,.55,.24),this.composer.addPass(this.bloomPass),this.composer.addPass(new $t),this.controls=new Qt(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.minDistance=6.2,this.controls.maxDistance=21,this.controls.minPolarAngle=Math.PI*.22,this.controls.maxPolarAngle=Math.PI*.62,this.controls.autoRotate=!1,this.controls.autoRotateSpeed=.72,this._setInitialCameraPosition(),this.raycaster=new Zt,this.ndc=new st,this.rayPlane=new te,this.rayIntersect=new R,this.cameraDir=new R,this._buildSkyDome(),this._buildBackgroundStars(),this._buildTreeParticles(),this._buildSpiralRibbons(),this._buildStarTopper(),this._buildBaseRings(),this._buildSnowAndDust(),this.fx=new pe(this.scene,this.targetPalette.fireworks),this.clock=new ee,this._onResize=this._handleResize.bind(this),window.addEventListener("resize",this._onResize),this.rafId=0,this._animate=this._loop.bind(this),this._loop()}_createColorSet(t){return{bgTop:new d(t.bgTop),bgBottom:new d(t.bgBottom),primary:new d(t.primary),secondary:new d(t.secondary),gold:new d(t.gold),accent:new d(t.accent),ribbonA:new d(t.ribbonA),ribbonB:new d(t.ribbonB),ring:new d(t.ring),starCore:new d(t.starCore),starGlow:new d(t.starGlow)}}_getIdealFraming(){const t=window.innerWidth/Math.max(window.innerHeight,1);return t<.85?{distance:Math.min(16.2,Math.max(12.8,10.6/Math.max(t,.45))),targetY:this.cardExpanded?-.82:.12}:{distance:11.4,targetY:this.cardExpanded?-.35:.18}}_setInitialCameraPosition(){const{distance:t}=this._getIdealFraming();this.camera.position.set(0,1.4,t+3.2),this.controls.target.set(0,.15,0),this.controls.update()}_buildSkyDome(){const t=new ie(75,24,16);this.skyMaterial=new M({uniforms:{uBgTop:{value:this.liveColors.bgTop.clone()},uBgBottom:{value:this.liveColors.bgBottom.clone()},uNebulaGlow:{value:this.liveColors.primary.clone()},uTime:{value:0}},vertexShader:be,fragmentShader:we,side:se,depthWrite:!1}),this.skyMesh=new K(t,this.skyMaterial),this.scene.add(this.skyMesh)}_buildBackgroundStars(){const e=new Float32Array(2550),i=new Float32Array(850),a=new Float32Array(850);for(let n=0;n<850;n+=1){const l=24+Math.random()*40,r=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1);e[n*3]=l*Math.sin(h)*Math.cos(r),e[n*3+1]=l*Math.cos(h),e[n*3+2]=l*Math.sin(h)*Math.sin(r),i[n]=1.6+Math.random()*3.2,a[n]=Math.random()*Math.PI*2}const o=new A;o.setAttribute("position",new c(e,3)),o.setAttribute("aSize",new c(i,1)),o.setAttribute("aSpeed",new c(new Float32Array(850),1)),o.setAttribute("aPhase",new c(a,1)),this.bgStarsMat=new M({uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uTint:{value:this.liveColors.accent.clone()}},vertexShader:vt,fragmentShader:Ct,transparent:!0,depthWrite:!1,blending:x}),this.bgStars=new E(o,this.bgStarsMat),this.scene.add(this.bgStars)}_buildTreeParticles(){const t=this.isMobile?15e3:22e3,e=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t),n=new Float32Array(t),l=new Float32Array(t),r=new Float32Array(t),h=-3.2,u=6.8,f=2.65;for(let b=0;b<t;b+=1){const y=b*3,v=1-Math.pow(Math.random(),.72),C=h+v*u,S=v*8%1,H=.74+.3*Math.pow(1-S,.7),w=Math.random()*Math.PI*2,Nt=1+.085*Math.sin(w*5+v*11),Wt=Math.pow(1-v,.94)*f*H*Nt,q=Math.random()<.085?1:0,ht=q>.5?.88+Math.random()*.16:Math.pow(Math.random(),.36),ut=Wt*ht;e[y]=Math.cos(w)*ut,e[y+1]=C+(Math.random()-.5)*.14,e[y+2]=Math.sin(w)*ut;const dt=5.5+Math.random()*11.5,mt=Math.random()*Math.PI*2,Ot=(Math.random()-.5)*9.5;i[y]=Math.cos(mt)*dt,i[y+1]=Ot,i[y+2]=Math.sin(mt)*dt,a[b]=v,o[b]=Math.min(1,Math.max(0,ht*.7+Math.sin(w*2+v*6)*.15+.15)),n[b]=q,l[b]=q>.5?4.4+Math.random()*3.8:1.7+Math.random()*2.8,r[b]=Math.random()*Math.PI*2}const p=new A;p.setAttribute("position",new c(e,3)),p.setAttribute("aStartPos",new c(i,3)),p.setAttribute("aHeightRatio",new c(a,1)),p.setAttribute("aColorMix",new c(o,1)),p.setAttribute("aIsJewel",new c(n,1)),p.setAttribute("aSize",new c(l,1)),p.setAttribute("aPhase",new c(r,1)),this.treeMaterial=new M({uniforms:{uTime:{value:0},uAssemble:{value:0},uPixelRatio:{value:this.pixelRatio},uColorPrimary:{value:this.liveColors.primary.clone()},uColorSecondary:{value:this.liveColors.secondary.clone()},uColorGold:{value:this.liveColors.gold.clone()},uColorAccent:{value:this.liveColors.accent.clone()}},vertexShader:ge,fragmentShader:ve,transparent:!0,depthWrite:!1,blending:x}),this.treePoints=new E(p,this.treeMaterial),this.treePoints.frustumCulled=!1,this.scene.add(this.treePoints)}_buildSpiralRibbons(){const t=this.isMobile?2800:3800,e=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t),n=new Float32Array(t);for(let r=0;r<t;r+=1)i[r]=Math.random(),a[r]=r%2,o[r]=(Math.random()-.5)*2,n[r]=2+Math.random()*3.1;const l=new A;l.setAttribute("position",new c(e,3)),l.setAttribute("aT",new c(i,1)),l.setAttribute("aStrand",new c(a,1)),l.setAttribute("aOffset",new c(o,1)),l.setAttribute("aSize",new c(n,1)),this.ribbonMaterial=new M({uniforms:{uTime:{value:0},uAssemble:{value:0},uPixelRatio:{value:this.pixelRatio},uRibbonA:{value:this.liveColors.ribbonA.clone()},uRibbonB:{value:this.liveColors.ribbonB.clone()}},vertexShader:Ce,fragmentShader:ye,transparent:!0,depthWrite:!1,blending:x}),this.ribbonPoints=new E(l,this.ribbonMaterial),this.ribbonPoints.frustumCulled=!1,this.scene.add(this.ribbonPoints)}_buildStarTopper(){this.starGroup=new oe,this.starGroup.position.set(0,3.88,0);const t=Te(.44,.19,.15);this.starMeshMat=new ae({color:this.liveColors.starCore.clone(),transparent:!0,opacity:0}),this.starMesh=new K(t,this.starMeshMat),this.starGroup.add(this.starMesh);const e=new ne(3.2,3.2);this.haloMat=new M({uniforms:{uCoreColor:{value:this.liveColors.starCore.clone()},uGlowColor:{value:this.liveColors.starGlow.clone()},uIntensity:{value:0},uTime:{value:0}},vertexShader:Ae,fragmentShader:Pe,transparent:!0,depthWrite:!1,blending:x}),this.haloMesh=new K(e,this.haloMat),this.starGroup.add(this.haloMesh),this.scene.add(this.starGroup)}_buildBaseRings(){const t=this.isMobile?2400:3400,e=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t);for(let l=0;l<t;l+=1){const h=.95+Math.floor(Math.random()*4)*.95;i[l]=Math.max(.35,h+(Math.random()-.5)*.52),a[l]=Math.random()*Math.PI*2,o[l]=1.6+Math.random()*2.4}const n=new A;n.setAttribute("position",new c(e,3)),n.setAttribute("aRadius",new c(i,1)),n.setAttribute("aAngle",new c(a,1)),n.setAttribute("aSize",new c(o,1)),this.ringMaterial=new M({uniforms:{uTime:{value:0},uAssemble:{value:0},uPixelRatio:{value:this.pixelRatio},uRingColor:{value:this.liveColors.ring.clone()},uGoldColor:{value:this.liveColors.gold.clone()}},vertexShader:Me,fragmentShader:xe,transparent:!0,depthWrite:!1,blending:x}),this.ringPoints=new E(n,this.ringMaterial),this.ringPoints.frustumCulled=!1,this.scene.add(this.ringPoints)}_buildSnowAndDust(){const t=this.isMobile?900:1250,e=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t);for(let l=0;l<t;l+=1)e[l*3]=(Math.random()-.5)*20,e[l*3+1]=(Math.random()-.5)*18,e[l*3+2]=(Math.random()-.5)*20,i[l]=1.6+Math.random()*3,a[l]=.25+Math.random()*.65,o[l]=Math.random()*Math.PI*2;const n=new A;n.setAttribute("position",new c(e,3)),n.setAttribute("aSize",new c(i,1)),n.setAttribute("aSpeed",new c(a,1)),n.setAttribute("aPhase",new c(o,1)),this.snowMaterial=new M({uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uTint:{value:this.liveColors.primary.clone()}},vertexShader:vt,fragmentShader:Ct,transparent:!0,depthWrite:!1,blending:x}),this.snowPoints=new E(n,this.snowMaterial),this.scene.add(this.snowPoints)}triggerAssembly(t){this.onAssemblyComplete=t,this.assembleTarget=1,this.assembleValue=0,this.assembleElapsed=0,this.isAssembling=!0,this.assemblyFinished=!1,this.controls.autoRotate=!1}resetToIntro(){this.assembleTarget=0,this.assembleValue=0,this.assembleElapsed=0,this.isAssembling=!1,this.assemblyFinished=!1,this.cardExpanded=!1,this.controls.autoRotate=!1,this._setInitialCameraPosition()}setTheme(t){const e=Math.max(0,Math.min(P.length-1,t));this.currentThemeIndex=e,this.targetPalette=P[e],this.fx.setPalette(this.targetPalette.fireworks)}setCardExpanded(t){this.cardExpanded=!!t}_clientToWorldPoint(t,e){const i=this.renderer.domElement.getBoundingClientRect();return this.ndc.x=(t-i.left)/i.width*2-1,this.ndc.y=-((e-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.camera.getWorldDirection(this.cameraDir),this.rayPlane.setFromNormalAndCoplanarPoint(this.cameraDir,new R(0,.2,0)),this.raycaster.ray.intersectPlane(this.rayPlane,this.rayIntersect),this.rayIntersect.clone()}emitTrailAtClientPoint(t,e){const i=this._clientToWorldPoint(t,e);this.fx.emitTrail(i,2)}spawnFireworkAtClientPoint(t,e){const i=this._clientToWorldPoint(t,e);i.distanceTo(this.starGroup.position)<1.35?(this.starFlareBoost=1,this.fx.spawnFirework(this.starGroup.position.clone().add(new R(0,.3,0)),1.15,!0)):this.fx.spawnFirework(i,1,!1)}spawnCrownFirework(){this.starFlareBoost=1.25,this.fx.spawnFirework(new R(0,4.15,-.4),1.05,!0)}getDomElement(){return this.renderer.domElement}_lerpThemeColors(t){const e=Math.min(1,t*4.5),i=this.targetPalette;this.liveColors.bgTop.lerp(new d(i.bgTop),e),this.liveColors.bgBottom.lerp(new d(i.bgBottom),e),this.liveColors.primary.lerp(new d(i.primary),e),this.liveColors.secondary.lerp(new d(i.secondary),e),this.liveColors.gold.lerp(new d(i.gold),e),this.liveColors.accent.lerp(new d(i.accent),e),this.liveColors.ribbonA.lerp(new d(i.ribbonA),e),this.liveColors.ribbonB.lerp(new d(i.ribbonB),e),this.liveColors.ring.lerp(new d(i.ring),e),this.liveColors.starCore.lerp(new d(i.starCore),e),this.liveColors.starGlow.lerp(new d(i.starGlow),e),this.skyMaterial.uniforms.uBgTop.value.copy(this.liveColors.bgTop),this.skyMaterial.uniforms.uBgBottom.value.copy(this.liveColors.bgBottom),this.skyMaterial.uniforms.uNebulaGlow.value.copy(this.liveColors.primary),this.treeMaterial.uniforms.uColorPrimary.value.copy(this.liveColors.primary),this.treeMaterial.uniforms.uColorSecondary.value.copy(this.liveColors.secondary),this.treeMaterial.uniforms.uColorGold.value.copy(this.liveColors.gold),this.treeMaterial.uniforms.uColorAccent.value.copy(this.liveColors.accent),this.ribbonMaterial.uniforms.uRibbonA.value.copy(this.liveColors.ribbonA),this.ribbonMaterial.uniforms.uRibbonB.value.copy(this.liveColors.ribbonB),this.ringMaterial.uniforms.uRingColor.value.copy(this.liveColors.ring),this.ringMaterial.uniforms.uGoldColor.value.copy(this.liveColors.gold),this.snowMaterial.uniforms.uTint.value.copy(this.liveColors.primary),this.bgStarsMat.uniforms.uTint.value.copy(this.liveColors.accent),this.starMeshMat.color.copy(this.liveColors.starCore),this.haloMat.uniforms.uCoreColor.value.copy(this.liveColors.starCore),this.haloMat.uniforms.uGlowColor.value.copy(this.liveColors.starGlow)}_handleResize(){const t=window.innerWidth,e=Math.max(window.innerHeight,1);this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.renderer.setPixelRatio(this.pixelRatio),this.composer.setSize(t,e),this.bloomPass.resolution.set(t,e),this.treeMaterial.uniforms.uPixelRatio.value=this.pixelRatio,this.ribbonMaterial.uniforms.uPixelRatio.value=this.pixelRatio,this.ringMaterial.uniforms.uPixelRatio.value=this.pixelRatio,this.snowMaterial.uniforms.uPixelRatio.value=this.pixelRatio,this.bgStarsMat.uniforms.uPixelRatio.value=this.pixelRatio,this.fx.setPixelRatio(this.pixelRatio)}_loop(){this.rafId=requestAnimationFrame(this._animate);const t=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime;if(this.isAssembling){this.assembleElapsed+=t;const a=Math.min(1,this.assembleElapsed/3.2);this.assembleValue=a;const{distance:o,targetY:n}=this._getIdealFraming(),l=new R(0,.85,o);this.camera.position.lerp(l,Math.min(1,t*1.9)),this.controls.target.y=$.lerp(this.controls.target.y,n,Math.min(1,t*2.2)),a>=1&&!this.assemblyFinished&&(this.assemblyFinished=!0,this.isAssembling=!1,this.controls.autoRotate=!0,this.spawnCrownFirework(),typeof this.onAssemblyComplete=="function"&&this.onAssemblyComplete())}else if(this.assemblyFinished){const{targetY:a}=this._getIdealFraming();this.controls.target.y=$.lerp(this.controls.target.y,a,Math.min(1,t*3))}const i=$.smoothstep(this.assembleValue,.72,1);this.starFlareBoost=Math.max(0,this.starFlareBoost-t*1.6),this.starMeshMat.opacity=i,this.starMesh.scale.setScalar(.15+i*.85+this.starFlareBoost*.16),this.starMesh.rotation.y=e*.85,this.haloMesh.lookAt(this.camera.position),this.haloMat.uniforms.uTime.value=e,this.haloMat.uniforms.uIntensity.value=i*(1+this.starFlareBoost*.9),this.skyMaterial.uniforms.uTime.value=e,this.treeMaterial.uniforms.uTime.value=e,this.treeMaterial.uniforms.uAssemble.value=this.assembleValue,this.ribbonMaterial.uniforms.uTime.value=e,this.ribbonMaterial.uniforms.uAssemble.value=this.assembleValue,this.ringMaterial.uniforms.uTime.value=e,this.ringMaterial.uniforms.uAssemble.value=this.assembleValue,this.snowMaterial.uniforms.uTime.value=e,this.bgStarsMat.uniforms.uTime.value=e,this._lerpThemeColors(t),this.fx.update(t,e),this.controls.update(),this.composer.render()}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),this.controls.dispose(),this.fx.dispose(),this.renderer.dispose()}}const Ee=document.getElementById("canvas-container"),j=document.getElementById("intro-overlay"),Re=document.getElementById("intro-to"),Pt=document.getElementById("hud-top"),Tt=document.getElementById("headline-main"),St=document.getElementById("headline-sub"),yt=document.getElementById("btn-audio"),Fe=document.getElementById("btn-create"),U=document.getElementById("blessing-wrapper"),Et=document.getElementById("btn-toggle-card"),Be=document.getElementById("toggle-card-label"),Ge=document.getElementById("card-to"),Mt=document.getElementById("card-msg"),_e=document.getElementById("card-from"),Ie=document.getElementById("card-hint"),k=document.getElementById("creator-modal"),Le=document.getElementById("modal-backdrop"),ke=document.getElementById("btn-close-modal"),Ve=document.getElementById("creator-form"),ot=document.getElementById("theme-picker"),at=document.getElementById("title-mode-picker"),Rt=document.getElementById("input-to"),Ft=document.getElementById("input-from"),rt=document.getElementById("input-msg"),ze=document.getElementById("btn-random-msg"),De=document.getElementById("btn-preview-card"),Bt=document.getElementById("share-link-box"),B=document.getElementById("share-link-input"),He=document.getElementById("btn-select-link"),tt=document.getElementById("toast");let m=ue(window.location.search),G=m.theme,_=m.titleMode,et=0,V=!1,lt=!1,ct=!1,W=null,O=null,it=null;const Y=new fe,T=new Se(Ee,m.theme);function Gt(s){const t=P[s]||P[0],e=document.documentElement;e.style.setProperty("--accent",t.cssAccent),e.style.setProperty("--accent-soft",t.cssAccentSoft),e.style.setProperty("--accent-glow",t.cssGlow);const i=document.querySelector('meta[name="theme-color"]');i&&i.setAttribute("content",t.bgTop)}function D(s,t=!0){const e=L[s.titleMode]||L[0];Re.textContent=s.to,Tt.textContent=e.main,St.textContent=e.sub,Ge.textContent=s.to,_e.textContent=s.from,Mt.textContent="",s.msg.split(`
`).forEach((a,o)=>{const n=document.createElement("p");n.className="msg-line",n.textContent=a||" ",t?n.style.animationDelay=`${o*240}ms`:(n.style.animation="none",n.style.opacity="1",n.style.transform="none"),Mt.appendChild(n)}),Gt(s.theme),T.setTheme(s.theme)}function I(s){tt.textContent=s,tt.classList.add("is-visible"),it&&clearTimeout(it),it=setTimeout(()=>{tt.classList.remove("is-visible")},2800)}function _t(s){ct=s,U.classList.toggle("is-collapsed",s),Et.setAttribute("aria-expanded",String(!s)),Be.textContent=s?"✉️ 展开专属祝福":"收起信笺",T.setCardExpanded(lt&&!s)}function It(){W&&(clearTimeout(W),W=null),O&&(clearTimeout(O),O=null)}function Lt(){V||(V=!0,It(),Y.unlockAndPlay(),Y.playIgniteGlissando(),j.classList.add("is-leaving"),W=setTimeout(()=>{Pt.classList.remove("is-hidden")},2400),T.triggerAssembly(()=>{O=setTimeout(()=>{lt=!0,D(m,!0),U.classList.remove("is-hidden"),_t(!1)},2e3)}))}function Ne(s){It(),m=F(s),V=!1,lt=!1,ct=!1,D(m,!1),T.resetToIntro(),Pt.classList.add("is-hidden"),U.classList.add("is-hidden"),U.classList.remove("is-collapsed"),j.classList.remove("is-leaving")}j.addEventListener("click",Lt);j.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),Lt())});yt.addEventListener("click",()=>{const s=Y.toggleMute();yt.classList.toggle("is-muted",s),I(s?"已静音 🔇":"音乐已开启 🎵")});Et.addEventListener("click",()=>{_t(!ct)});const X=T.getDomElement();let kt=0,Vt=0,zt=0,z=!1,xt=0;X.addEventListener("pointerdown",s=>{z=!0,kt=s.clientX,Vt=s.clientY,zt=performance.now()});X.addEventListener("pointermove",s=>{if(!V)return;const t=performance.now();(z||s.pointerType==="mouse")&&t-xt>24&&(xt=t,T.emitTrailAtClientPoint(s.clientX,s.clientY))});X.addEventListener("pointerup",s=>{if(!z||(z=!1,!V))return;const t=Math.hypot(s.clientX-kt,s.clientY-Vt),e=performance.now()-zt;t<8&&e<300&&(T.spawnFireworkAtClientPoint(s.clientX,s.clientY),Y.playFireworkChime(),Ie.classList.add("is-faded"))});X.addEventListener("pointercancel",()=>{z=!1});function We(){ot.textContent="",P.forEach((s,t)=>{const e=document.createElement("button");e.type="button",e.className="theme-chip",e.dataset.theme=String(t);const i=document.createElement("span");i.className="theme-swatch",i.style.background=s.swatch;const a=document.createElement("span");a.textContent=s.name,e.appendChild(i),e.appendChild(a),e.addEventListener("click",()=>{G=t,nt(),Gt(G),T.setTheme(G)}),ot.appendChild(e)}),at.textContent="",L.forEach((s,t)=>{const e=document.createElement("button");e.type="button",e.className="segment-chip",e.dataset.titleMode=String(t),e.textContent=s.label,e.addEventListener("click",()=>{_=t,nt();const i=L[_];Tt.textContent=i.main,St.textContent=i.sub}),at.appendChild(e)})}function nt(){ot.querySelectorAll(".theme-chip").forEach(s=>{s.classList.toggle("is-active",Number(s.dataset.theme)===G)}),at.querySelectorAll(".segment-chip").forEach(s=>{s.classList.toggle("is-active",Number(s.dataset.titleMode)===_)})}function Oe(){G=m.theme,_=m.titleMode,Rt.value=m.to,Ft.value=m.from,rt.value=m.msg,Bt.classList.add("is-hidden"),nt(),k.classList.add("is-open"),k.setAttribute("aria-hidden","false")}function J(s=!0){k.classList.remove("is-open"),k.setAttribute("aria-hidden","true"),s&&D(m,!1)}function Dt(){return F({to:Rt.value,msg:rt.value,from:Ft.value,theme:G,titleMode:_})}async function Ht(s){if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(s),!0}catch{}const t=document.createElement("textarea");t.value=s,t.setAttribute("readonly",""),t.style.position="fixed",t.style.left="-9999px",document.body.appendChild(t),t.select();let e=!1;try{e=document.execCommand("copy")}catch{e=!1}return document.body.removeChild(t),e}Fe.addEventListener("click",Oe);ke.addEventListener("click",()=>J(!0));Le.addEventListener("click",()=>J(!0));document.addEventListener("keydown",s=>{s.key==="Escape"&&k.classList.contains("is-open")&&J(!0)});ze.addEventListener("click",()=>{const s=ft[_]||ft[0];et=(et+1)%s.length,rt.value=s[et],I("已切换一条灵感祝福 ✨")});De.addEventListener("click",()=>{const s=Dt(),t=At(s,window.location.href);window.history.replaceState(null,"",t),J(!1),Ne(s),I("已切换为收件人视角，轻触屏幕体验开场 ✨")});Ve.addEventListener("submit",async s=>{s.preventDefault(),m=Dt(),D(m,!1);const e=At(m,window.location.href);window.history.replaceState(null,"",e),B.value=e,Bt.classList.remove("is-hidden"),await Ht(e)?I("专属链接已复制！快去微信粘贴发给朋友吧 ✨"):(B.focus(),B.select(),I("链接已生成，请长按上方输入框复制 ✨"))});He.addEventListener("click",async()=>{const s=B.value;if(!s)return;const t=await Ht(s);B.focus(),B.select(),I(t?"已再次复制到剪贴板 ✨":"已选中链接，请手动复制")});We();D(m,!1);
