/**
 * The hero: a cyclist in a yellow jacket riding forever through a sunset meadow.
 * Plain three.js (no React renderer). Everything that moves is a pure function
 * of elapsed time, so a still frame or a frame-stepped capture is exact.
 *
 *  - shader sky dome: gradient, sun, drifting fbm clouds lit by the low sun
 *  - instanced grass: one draw call, wind bending on the GPU, each blade
 *    wraps in x inside a band sized to the view at its depth (infinite field)
 *  - three repeating hill silhouettes with atmospheric fog, scrolling at
 *    parallax speeds; floating pollen
 *  - low-poly rider: lathe torso, capsule limbs with two-bone IK onto pedals
 *    that turn with the crank and onto the hoods, helmet + glasses, spinning
 *    wheels and crank
 */
import * as THREE from "three";

export type RideOptions = {
  reduced?: boolean;
  /** called ~5x a second with the distance "ridden" since the page opened */
  onKm?: (km: number) => void;
};

export type RideHandle = {
  start: () => void;
  stop: () => void;
  setPointer: (x: number, y: number) => void;
  resize: () => void;
  dispose: () => void;
};

const SPEED = 3.6; // world units per second the meadow scrolls past
const KMH = 24; // what the counter pretends the rider does
const WHEEL_R = 0.34;
const GEAR = 2.3;

const C = (hex: string) => new THREE.Color(hex);

/* ------------------------------------------------------------------ sky */

const skyVert = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;

const skyFrag = /* glsl */ `
uniform float uTime;
uniform vec3 uSun;
uniform vec3 uZenith, uHigh, uLow, uHorizon, uSunCol, uCloudDark, uCloudLit;
varying vec3 vDir;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  float a = hash(i), b = hash(i+vec2(1.,0.)), c = hash(i+vec2(0.,1.)), d = hash(i+vec2(1.,1.));
  vec2 u = f*f*(3.-2.*f);
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  mat2 r = mat2(.8,.6,-.6,.8);
  for(int i=0;i<5;i++){ v += a*noise(p); p = r*p*2.03 + 17.1; a *= .5; }
  return v;
}

void main(){
  vec3 d = normalize(vDir);
  float y = d.y;
  // gradient: horizon glow -> coral -> plum -> indigo
  vec3 col = mix(uHorizon, uLow, smoothstep(-0.02, 0.10, y));
  col = mix(col, uHigh, smoothstep(0.08, 0.30, y));
  col = mix(col, uZenith, smoothstep(0.26, 0.85, y));
  float sd = max(dot(d, uSun), 0.0);
  col += uSunCol * (pow(sd, 8.0) * 0.45 + pow(sd, 60.0) * 0.6);
  // a warm band along the horizon all the way round
  col += uHorizon * 0.25 * exp(-abs(y) * 22.0);

  // clouds on a plane above the meadow, drifting slowly
  if (y > -0.01) {
    vec2 uv = d.xz / (y + 0.16) * 1.15;
    vec2 drift = vec2(uTime * 0.018, uTime * 0.004);
    float n = fbm(uv * 0.9 + drift);
    float n2 = fbm(uv * 0.9 + drift + vec2(uSun.x, uSun.z) * 0.08);
    float dens = smoothstep(0.50, 0.78, n) * smoothstep(0.0, 0.10, y) * (1.0 - smoothstep(0.55, 0.95, y));
    float lit = clamp((n - n2) * 6.0 + 0.45, 0.0, 1.0);
    float toward = pow(sd, 3.0);
    vec3 cc = mix(uCloudDark, uCloudLit, clamp(lit * (0.45 + toward * 1.2) + (1.0 - smoothstep(0.0, 0.35, y)) * 0.35, 0.0, 1.0));
    col = mix(col, cc, dens * 0.92);
  }
  // sun disc, drawn over the clouds so it can peek through
  col = mix(col, uSunCol * 1.4, smoothstep(0.9993, 0.9997, sd));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

/* ---------------------------------------------------------------- grass */

const grassVert = /* glsl */ `
uniform float uTime, uDist, uCenterX;
attribute vec4 aOffset; // x, z, wrap width, phase
attribute vec4 aParams; // height, width, yaw, rand
varying float vH;
varying float vRand;
#include <fog_pars_vertex>
void main(){
  float h = aParams.x;
  float t = position.y;
  vec3 p = vec3(position.x * aParams.y * (1.0 - t * 0.82), t * h, 0.0);
  float c = cos(aParams.z), s = sin(aParams.z);
  p = vec3(p.x * c, p.y, p.x * s);
  float W = aOffset.z;
  float bx = mod(aOffset.x - uDist + W * 0.5, W) - W * 0.5 + uCenterX;
  float wx = aOffset.x - uDist; // world-fixed phase, moves with the ground
  float wind = sin(wx * 0.32 + uTime * 1.25 + aOffset.y * 0.21) * 0.55
             + sin(wx * 1.3 + aOffset.y * 0.9 + uTime * 2.6 + aOffset.w) * 0.22
             + sin(uTime * 0.5 + aOffset.y * 0.05) * 0.25;
  float bend = (0.18 + wind * 0.32) * t * t * h;
  p.x += bend;
  p.z += bend * 0.25;
  p.y -= abs(bend) * bend * 0.6 / max(h, 0.05);
  vec4 mvPosition = modelViewMatrix * vec4(vec3(bx, 0.0, aOffset.y) + p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  vH = t;
  vRand = aParams.w;
  #include <fog_vertex>
}`;

const grassFrag = /* glsl */ `
uniform vec3 uBase, uMid, uTip, uGlow;
varying float vH;
varying float vRand;
#include <fog_pars_fragment>
void main(){
  vec3 col = mix(uBase, uMid, smoothstep(0.0, 0.55, vH));
  col = mix(col, uTip * (0.75 + vRand * 0.5), smoothstep(0.45, 1.0, vH));
  col *= 0.72 + vRand * 0.55;
  col += uGlow * pow(vH, 3.0) * 0.35 * vRand;
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <colorspace_fragment>
}`;

/* --------------------------------------------------------------- ground */

const groundVert = /* glsl */ `
varying vec3 vW;
#include <fog_pars_vertex>
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const groundFrag = /* glsl */ `
uniform float uDist;
uniform vec3 uGrass, uPath, uPathDark;
varying vec3 vW;
#include <fog_pars_fragment>
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
void main(){
  vec2 q = vec2(vW.x + uDist, vW.z);
  float path = 1.0 - smoothstep(0.38, 0.62, abs(vW.z + 0.02));
  float grain = hash(floor(q * 14.0));
  float ruts = smoothstep(0.06, 0.0, abs(abs(vW.z) - 0.16));
  vec3 g = uGrass * (0.8 + hash(floor(q * 3.0)) * 0.35);
  vec3 p = mix(uPath, uPathDark, grain * 0.6 + ruts * 0.5);
  vec3 col = mix(g, p, path);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <colorspace_fragment>
}`;

/* --------------------------------------------------------------- pollen */

const pollenVert = /* glsl */ `
uniform float uTime, uDist, uCenterX, uPx;
attribute vec4 aSeed;
varying float vA;
void main(){
  float W = 22.0;
  float x = mod(aSeed.x - uDist * 0.9 + uTime * 0.3 + W * 0.5, W) - W * 0.5 + uCenterX;
  float y = aSeed.y + sin(uTime * 0.7 + aSeed.w * 6.28) * 0.18;
  float z = aSeed.z + cos(uTime * 0.5 + aSeed.w * 3.1) * 0.2;
  vec4 mv = modelViewMatrix * vec4(x, y, z, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uPx * (0.6 + aSeed.w) * (14.0 / -mv.z);
  vA = (0.35 + 0.65 * fract(aSeed.w * 7.3)) * smoothstep(40.0, 6.0, -mv.z);
}`;

const pollenFrag = /* glsl */ `
uniform vec3 uCol;
varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vA;
  gl_FragColor = vec4(uCol * a, a);
  #include <colorspace_fragment>
}`;

/* ------------------------------------------------------------- helpers */

function periodicHills(P: number, seed: number) {
  const ks = [1, 2, 3, 5, 8, 13];
  const amps = [1, 0.55, 0.35, 0.18, 0.09, 0.05];
  const ph = ks.map((_, i) => Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453 % (Math.PI * 2));
  return (x: number) => {
    let v = 0;
    ks.forEach((k, i) => (v += amps[i] * Math.sin((Math.PI * 2 * k * x) / P + ph[i])));
    return v / 2.3; // ~[-1, 1]
  };
}

function hillMesh(P: number, base: number, amp: number, seed: number, top: THREE.Color, bottom: THREE.Color) {
  const f = periodicHills(P, seed);
  const seg = 360;
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const x = -2 * P + (4 * P * i) / seg;
    const y = base + amp * (0.5 + 0.5 * f(x));
    pos.push(x, y, 0, x, -4, 0);
    col.push(top.r, top.g, top.b, bottom.r, bottom.g, bottom.b);
    if (i < seg) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: true });
  return new THREE.Mesh(g, m);
}

const UP = new THREE.Vector3(0, 1, 0);
const tmpV = new THREE.Vector3();

/** place a Y-aligned mesh so it spans a -> b */
function span(mesh: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) {
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  tmpV.copy(b).sub(a).normalize();
  mesh.quaternion.setFromUnitVectors(UP, tmpV);
}

/** two-bone IK: joint position for root a, target b, bone lengths, pole hint */
function ik(a: THREE.Vector3, b: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3, out: THREE.Vector3) {
  const ab = tmpV.copy(b).sub(a);
  let d = ab.length();
  d = Math.min(Math.max(d, Math.abs(l1 - l2) + 1e-3), l1 + l2 - 1e-3);
  ab.normalize();
  const x = (l1 * l1 + d * d - l2 * l2) / (2 * d);
  const h = Math.sqrt(Math.max(l1 * l1 - x * x, 0));
  const n = pole.clone().sub(ab.clone().multiplyScalar(pole.dot(ab))).normalize();
  return out.copy(a).addScaledVector(ab, x).addScaledVector(n, h);
}

/* ------------------------------------------------------------- cyclist */

function buildCyclist() {
  const g = new THREE.Group();
  const jacket = new THREE.MeshLambertMaterial({ color: C("#ffbe38") });
  const jacketDark = new THREE.MeshLambertMaterial({ color: C("#d99a1e") });
  const tights = new THREE.MeshLambertMaterial({ color: C("#1b1916") });
  const skin = new THREE.MeshLambertMaterial({ color: C("#b97f58") });
  const helmetM = new THREE.MeshLambertMaterial({ color: C("#f1ebdf") });
  const helmetDark = new THREE.MeshLambertMaterial({ color: C("#22201c") });
  const shoe = new THREE.MeshLambertMaterial({ color: C("#e9e2d3") });
  const frame = new THREE.MeshLambertMaterial({ color: C("#efe8da") });
  const metal = new THREE.MeshLambertMaterial({ color: C("#8d8a84") });
  const black = new THREE.MeshLambertMaterial({ color: C("#121110") });
  const glass = new THREE.MeshPhongMaterial({ color: C("#140f0c"), specular: C("#ffb070"), shininess: 80 });

  const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
  const tube = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 10), m);
    span(mesh, a, b);
    g.add(mesh);
    return mesh;
  };

  // --- bike frame (side plane, z = 0)
  const R = V(-0.52, WHEEL_R), F = V(0.5, WHEEL_R), BB = V(-0.06, 0.29);
  const ST = V(-0.21, 0.86), HTt = V(0.36, 0.85), HTb = V(0.41, 0.7);
  for (const z of [-0.05, 0.05]) {
    tube(V(R.x, R.y, z), V(BB.x, BB.y, z * 0.6), 0.012, frame);
    tube(V(R.x, R.y, z), V(ST.x, ST.y - 0.03, z * 0.3), 0.011, frame);
    tube(V(0.47, 0.5, z * 0.9), V(F.x, F.y, z), 0.012, frame);
    tube(V(HTb.x, HTb.y, z * 0.4), V(0.47, 0.5, z * 0.9), 0.013, frame);
  }
  tube(BB, ST, 0.02, frame);
  tube(BB, HTb, 0.024, frame);
  tube(ST, HTt, 0.019, frame);
  tube(HTb, V(HTt.x - 0.005, HTt.y + 0.03), 0.026, frame);
  tube(ST, V(-0.245, 0.97), 0.012, metal);
  const stemEnd = V(0.46, 0.9);
  tube(V(HTt.x - 0.005, HTt.y + 0.03), stemEnd, 0.014, black);
  tube(V(stemEnd.x, stemEnd.y, -0.21), V(stemEnd.x, stemEnd.y, 0.21), 0.012, black);
  for (const z of [-0.2, 0.2]) {
    tube(V(stemEnd.x, stemEnd.y, z), V(0.53, 0.885, z), 0.013, black);
    tube(V(0.53, 0.885, z), V(0.55, 0.81, z), 0.012, black);
    tube(V(0.55, 0.81, z), V(0.5, 0.76, z), 0.012, black);
  }
  const saddle = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.2, 4, 10), black);
  saddle.rotation.z = Math.PI / 2 + 0.04;
  saddle.scale.set(0.55, 1, 1.4);
  saddle.position.set(-0.25, 0.99, 0);
  g.add(saddle);
  // a bottle on the down tube, a little colour
  const bottle = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.14, 4, 10), jacketDark);
  span(bottle, V(0.07, 0.47, 0.0), V(0.19, 0.57, 0.0));
  bottle.position.add(V(0.02, 0.035, 0));
  g.add(bottle);

  // --- wheels
  const wheels: THREE.Group[] = [];
  for (const c of [R, F]) {
    const w = new THREE.Group();
    w.position.copy(c);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R - 0.018, 0.02, 8, 48), black);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R - 0.045, 0.012, 6, 40), metal);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.1, 10), metal);
    hub.rotation.x = Math.PI / 2;
    w.add(tire, rim, hub);
    for (let i = 0; i < 5; i++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.014, WHEEL_R - 0.05, 0.006), frame);
      const a = (i / 5) * Math.PI * 2;
      s.position.set(Math.cos(a) * (WHEEL_R - 0.05) * 0.5, Math.sin(a) * (WHEEL_R - 0.05) * 0.5, 0.012);
      s.rotation.z = a - Math.PI / 2;
      w.add(s);
    }
    const valve = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.03), jacket);
    valve.position.set(WHEEL_R - 0.05, 0, 0.012);
    w.add(valve);
    g.add(w);
    wheels.push(w);
  }

  // --- drivetrain
  const crank = new THREE.Group();
  crank.position.copy(BB);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 32), metal);
  ring.position.z = 0.06;
  crank.add(ring);
  g.add(crank);
  const armR = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.17, 0.012), black);
  const armL = armR.clone();
  g.add(armR, armL);
  const pedalR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.016, 0.07), black);
  const pedalL = pedalR.clone();
  g.add(pedalR, pedalL);
  tube(V(R.x, R.y, 0.06), V(BB.x, BB.y + 0.1, 0.06), 0.004, metal); // chain top
  tube(V(R.x, R.y - 0.04, 0.06), V(BB.x, BB.y - 0.1, 0.06), 0.004, metal);

  // --- rider
  const HIP = V(-0.235, 1.03);
  const SHO = V(0.19, 1.37);
  const L_THIGH = 0.46, L_SHIN = 0.47, L_UP = 0.33, L_FORE = 0.32;

  // torso: a lathe profile (smooth, tapered), squashed sideways
  const prof = [
    [0.0, -0.02], [0.1, 0.0], [0.128, 0.08], [0.137, 0.2], [0.15, 0.34], [0.155, 0.44], [0.135, 0.52], [0.085, 0.575], [0.0, 0.59],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const torsoGeo = new THREE.LatheGeometry(prof, 28);
  const torso = new THREE.Mesh(torsoGeo, jacket);
  g.add(torso);
  const placeTorso = (hip: THREE.Vector3, sho: THREE.Vector3) => {
    torso.position.copy(hip);
    torso.quaternion.setFromUnitVectors(UP, tmpV.copy(sho).sub(hip).normalize());
    const len = hip.distanceTo(sho);
    torso.scale.set(0.9, len / 0.55, 1.32);
  };
  // a dark stripe across the jacket
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.151, 0.012, 6, 28), tights);
  g.add(band);

  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.08, 4, 12), skin);
  g.add(neck);
  const head = new THREE.Group();
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 18), skin);
  skull.scale.set(1.08, 1.0, 0.92);
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), skin);
  jaw.position.set(0.045, -0.055, 0);
  jaw.scale.set(1.0, 0.8, 1.15);
  const ear = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), skin);
  ear.position.set(-0.01, -0.005, 0.088);
  ear.scale.set(0.7, 1.1, 0.5);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.118, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.56), helmetM);
  helmet.scale.set(1.34, 0.84, 1.08);
  helmet.position.set(-0.018, 0.034, 0);
  helmet.rotation.z = -0.06;
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.1, 14), helmetM);
  tail.rotation.z = Math.PI / 2 - 0.25;
  tail.position.set(-0.16, 0.05, 0);
  tail.scale.set(1, 1, 0.7);
  // vents: three dark slots across the shell
  const vents = new THREE.Group();
  for (let k = 0; k < 3; k++) {
    const v = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.05, 3, 6), helmetDark);
    v.rotation.x = Math.PI / 2;
    v.position.set(-0.06 + k * 0.055, 0.128 - Math.abs(k - 1) * 0.012, 0.055);
    const w = v.clone();
    w.position.z = -0.055;
    vents.add(v, w);
  }
  const stripe = vents;
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.083, 0.006, 4, 24), helmetDark);
  strap.rotation.y = Math.PI / 2;
  strap.rotation.x = 0.0;
  strap.position.set(0.005, -0.03, 0);
  strap.scale.set(1.1, 1, 1);
  const lens = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.13, 4, 10), glass);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0.094, 0.008, 0);
  lens.scale.set(0.7, 1, 1);
  head.add(skull, jaw, ear, helmet, tail, stripe, strap, lens);
  g.add(head);

  const capsule = (r: number, len: number, m: THREE.Material) => {
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 14), m);
    g.add(mesh);
    return mesh;
  };
  type Leg = { thigh: THREE.Mesh; shin: THREE.Mesh; foot: THREE.Mesh; z: number; phase: number };
  const legs: Leg[] = [
    { thigh: capsule(0.068, L_THIGH, tights), shin: capsule(0.05, L_SHIN, tights), foot: new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.07, 0.09), shoe), z: 0.105, phase: 0 },
    { thigh: capsule(0.068, L_THIGH, tights), shin: capsule(0.05, L_SHIN, tights), foot: new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.07, 0.09), shoe), z: -0.105, phase: Math.PI },
  ];
  legs.forEach((l) => g.add(l.foot));
  type Arm = { up: THREE.Mesh; fore: THREE.Mesh; hand: THREE.Mesh; z: number };
  const arms: Arm[] = [0.17, -0.17].map((z) => {
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), black);
    g.add(hand);
    return { up: capsule(0.05, L_UP, jacket), fore: capsule(0.04, L_FORE, jacket), hand, z };
  });

  const hip = new THREE.Vector3(), sho = new THREE.Vector3(), knee = new THREE.Vector3();
  const elbow = new THREE.Vector3(), ped = new THREE.Vector3(), ankle = new THREE.Vector3();
  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  const legPole = new THREE.Vector3(1, 0.15, 0);
  const CR = 0.17;

  function update(dist: number, time: number) {
    const wheelA = -dist / WHEEL_R;
    wheels.forEach((w) => (w.rotation.z = wheelA));
    const th = -dist / (WHEEL_R * GEAR); // crank angle, clockwise from camera side
    crank.rotation.z = th;

    const bob = Math.sin(th * 2) * 0.006;
    hip.set(HIP.x, HIP.y + bob * 0.3, 0);
    sho.set(SHO.x + Math.sin(time * 0.9) * 0.004, SHO.y + bob, 0);
    placeTorso(hip, sho);
    band.position.copy(hip).lerp(sho, 0.68);
    band.quaternion.copy(torso.quaternion);
    band.rotateX(Math.PI / 2);
    band.scale.set(0.9 * 0.98, 1.32 * 0.98, 1);

    const neckA = tmpA.copy(sho).add(V(0.035, 0.05));
    const headC = tmpB.copy(sho).add(V(0.135, 0.155 + bob * 0.5));
    span(neck, neckA, headC);
    head.position.copy(headC);
    head.rotation.z = -0.12 + Math.sin(time * 0.7) * 0.03;

    legs.forEach((l) => {
      const a = th + l.phase;
      ped.set(BB.x + Math.cos(a) * CR, BB.y + Math.sin(a) * CR, l.z * 0.9);
      const arm = l.phase === 0 ? armR : armL;
      arm.position.set(BB.x + Math.cos(a) * CR * 0.5, BB.y + Math.sin(a) * CR * 0.5, l.z * 0.75);
      arm.rotation.z = a - Math.PI / 2;
      const pedal = l.phase === 0 ? pedalR : pedalL;
      pedal.position.copy(ped);
      // ankling: heel drops on the downstroke
      const ank = -0.22 + Math.sin(a + 0.6) * 0.18;
      ankle.set(ped.x - 0.035 * Math.cos(ank) - 0.01, ped.y + 0.055, l.z);
      const hj = tmpA.set(hip.x, hip.y, l.z * 0.85);
      ik(hj, ankle, L_THIGH, L_SHIN, legPole, knee);
      span(l.thigh, hj, knee);
      span(l.shin, knee, ankle);
      l.foot.position.set(ped.x + 0.03, ped.y + 0.032, l.z * 0.92);
      l.foot.rotation.z = ank;
    });

    arms.forEach((a) => {
      const s = tmpA.set(sho.x - 0.02, sho.y - 0.02, a.z);
      const hnd = tmpB.set(0.53, 0.9, a.z * 1.12);
      const pole = new THREE.Vector3(-0.35, -1, a.z > 0 ? 0.7 : -0.7);
      ik(s, hnd, L_UP, L_FORE, pole, elbow);
      span(a.up, s, elbow);
      span(a.fore, elbow, hnd);
      a.hand.position.copy(hnd);
    });
  }

  // soft contact shadow
  const sh = document.createElement("canvas");
  sh.width = sh.height = 128;
  const ctx = sh.getContext("2d")!;
  const grd = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  grd.addColorStop(0, "rgba(0,0,0,0.55)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, 128, 128);
  const shadowTex = new THREE.CanvasTexture(sh);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 0.5),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, 0.004, 0.02);
  g.add(shadow);

  update(0, 0);
  return { group: g, update };
}

/* ---------------------------------------------------------------- scene */

export function createRideScene(canvas: HTMLCanvasElement, opts: RideOptions = {}): RideHandle {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: dpr <= 1.25,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const horizon = C("#f3a35f");
  scene.fog = new THREE.Fog(horizon, 10, 150);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 900);

  // sky
  const skyU = {
    uTime: { value: 0 },
    uSun: { value: new THREE.Vector3(0.36, 0.07, -1).normalize() },
    uZenith: { value: C("#1a1830") },
    uHigh: { value: C("#56324c") },
    uLow: { value: C("#cf6a4c") },
    uHorizon: { value: horizon.clone() },
    uSunCol: { value: C("#ffd27a") },
    uCloudDark: { value: C("#5a3249") },
    uCloudLit: { value: C("#ffb17a") },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(500, 48, 24),
    new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: skyVert, fragmentShader: skyFrag, side: THREE.BackSide, depthWrite: false }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  scene.add(sky);

  // lights
  scene.add(new THREE.HemisphereLight(C("#ffcf9e"), C("#2e241a"), 1.15));
  const key = new THREE.DirectionalLight(C("#ffd9b0"), 2.6);
  key.position.set(-4, 5, 7);
  scene.add(key);
  const rim = new THREE.DirectionalLight(C("#ff9550"), 2.6);
  rim.position.set(7, 2.5, -9);
  scene.add(rim);

  // hills (far -> near)
  const hills = [
    { m: hillMesh(220, 2, 14, 3, C("#c17565"), C("#d98a60")), z: -120, k: 0.05, P: 220 },
    { m: hillMesh(130, 0.5, 7.5, 7, C("#6f4352"), C("#8a5a52")), z: -72, k: 0.14, P: 130 },
    { m: hillMesh(80, -0.2, 3.2, 11, C("#3a3122"), C("#4a3d27")), z: -38, k: 0.34, P: 80 },
  ];
  hills.forEach((h) => {
    h.m.position.z = h.z;
    scene.add(h.m);
  });

  // ground
  const groundU = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    { uDist: { value: 0 }, uGrass: { value: C("#2a2c14") }, uPath: { value: C("#6b5236") }, uPathDark: { value: C("#3f2f20") } },
  ]);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(600, 300, 1, 1),
    new THREE.ShaderMaterial({ uniforms: groundU, vertexShader: groundVert, fragmentShader: groundFrag, fog: true }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.z = -120;
  scene.add(ground);

  // grass + pollen are rebuilt when the layout (desktop / phone) changes
  const grassU = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      uTime: { value: 0 },
      uDist: { value: 0 },
      uCenterX: { value: 0 },
      uBase: { value: C("#141808") },
      uMid: { value: C("#3d3f17") },
      uTip: { value: C("#c7a14a") },
      uGlow: { value: C("#ffb15e") },
    },
  ]);
  const grassMat = new THREE.ShaderMaterial({
    uniforms: grassU,
    vertexShader: grassVert,
    fragmentShader: grassFrag,
    side: THREE.DoubleSide,
    fog: true,
  });
  let grass: THREE.Mesh | null = null;

  const pollenU = {
    uTime: { value: 0 },
    uDist: { value: 0 },
    uCenterX: { value: 0 },
    uPx: { value: dpr },
    uCol: { value: C("#ffe2a6") },
  };
  const pollenMat = new THREE.ShaderMaterial({
    uniforms: pollenU,
    vertexShader: pollenVert,
    fragmentShader: pollenFrag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  let pollen: THREE.Points | null = null;

  const rider = buildCyclist();
  scene.add(rider.group);

  type Layout = { phone: boolean; camX: number; camY: number; camZ: number; lookY: number; fov: number; sun: THREE.Vector3 };
  let layout: Layout | null = null;

  function rand(seed: number) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function buildField(L: Layout, aspect: number) {
    if (grass) {
      scene.remove(grass);
      grass.geometry.dispose();
    }
    if (pollen) {
      scene.remove(pollen);
      pollen.geometry.dispose();
    }
    const count = L.phone ? 13000 : 38000;
    const zMin = -30, zMax = L.phone ? 2.2 : 4.2;
    const tanH = Math.tan(THREE.MathUtils.degToRad(L.fov / 2)) * aspect;

    const seg = 4;
    const pos: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i < seg; i++) pos.push(-0.5, i / seg, 0, 0.5, i / seg, 0);
    pos.push(0, 1, 0);
    for (let i = 0; i < seg - 1; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const t = (seg - 1) * 2;
    idx.push(t, t + 1, seg * 2);
    const geo = new THREE.InstancedBufferGeometry();
    geo.setIndex(idx);
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    const off = new Float32Array(count * 4);
    const par = new Float32Array(count * 4);
    const r = rand(1337);
    for (let i = 0; i < count; i++) {
      const z = zMin + (zMax - zMin) * Math.pow(r(), 0.85);
      // keep the cyclist's path clear
      if (Math.abs(z) < 0.42 && r() < 0.93) {
        i--;
        continue;
      }
      const dist = L.camZ - z;
      const W = 2 * (tanH * dist + 1.5) + 2;
      const far = THREE.MathUtils.clamp((dist - 4) / 30, 0, 1);
      off[i * 4] = (r() - 0.5) * W;
      off[i * 4 + 1] = z;
      off[i * 4 + 2] = W;
      off[i * 4 + 3] = r() * 6.28;
      par[i * 4] = (0.32 + r() * 0.42) * (1 + far * 0.6) * (Math.abs(z) < 0.7 ? 0.55 : z > 0 && z < 2.6 ? 0.62 : 1);
      par[i * 4 + 1] = (0.05 + r() * 0.04) * (1 + far * 2.2);
      par[i * 4 + 2] = r() * Math.PI;
      par[i * 4 + 3] = r();
    }
    geo.setAttribute("aOffset", new THREE.InstancedBufferAttribute(off, 4));
    geo.setAttribute("aParams", new THREE.InstancedBufferAttribute(par, 4));
    geo.instanceCount = count;
    grass = new THREE.Mesh(geo, grassMat);
    grass.frustumCulled = false;
    scene.add(grass);

    const pc = L.phone ? 120 : 320;
    const pg = new THREE.BufferGeometry();
    const seeds = new Float32Array(pc * 4);
    for (let i = 0; i < pc; i++) {
      seeds[i * 4] = (r() - 0.5) * 22;
      seeds[i * 4 + 1] = 0.2 + r() * 2.6;
      seeds[i * 4 + 2] = -8 + r() * (L.phone ? 9 : 12);
      seeds[i * 4 + 3] = r();
    }
    pg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pc * 3), 3));
    pg.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
    pollen = new THREE.Points(pg, pollenMat);
    pollen.frustumCulled = false;
    scene.add(pollen);
  }

  function resize() {
    const parent = canvas.parentElement || canvas;
    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const phone = aspect < 0.9;
    const next: Layout = phone
      ? { phone, camX: 0.02, camY: 0.62, camZ: 6.1, lookY: 0.46, fov: 50, sun: new THREE.Vector3(0.1, 0.12, -1).normalize() }
      : { phone, camX: aspect > 1.9 ? -2.4 : -1.9, camY: 1.0, camZ: 8.5, lookY: 0.86, fov: aspect < 1.3 ? 38 : 32, sun: new THREE.Vector3(0.36, 0.07, -1).normalize() };
    camera.aspect = aspect;
    camera.fov = next.fov;
    camera.updateProjectionMatrix();
    if (!layout || layout.phone !== next.phone || layout.fov !== next.fov || layout.camX !== next.camX) buildField(next, aspect);
    layout = next;
    skyU.uSun.value.copy(next.sun);
    grassU.uCenterX.value = next.camX;
    pollenU.uCenterX.value = next.camX;
    dirty = true;
    if (!running) render(clock);
  }

  // pointer parallax (smoothed)
  const ptr = { x: 0, y: 0, cx: 0, cy: 0 };
  let clock = opts.reduced ? 7.5 : performance.now() / 1000;
  let running = false;
  let raf = 0;
  let last = 0;
  let lastKm = -1;
  let dirty = true;

  function render(t: number) {
    const L = layout!;
    const dist = t * SPEED;
    skyU.uTime.value = t;
    grassU.uTime.value = t;
    grassU.uDist.value = dist;
    groundU.uDist.value = dist;
    pollenU.uTime.value = t;
    pollenU.uDist.value = dist;
    hills.forEach((h) => (h.m.position.x = L.camX - ((dist * h.k) % h.P)));
    rider.update(dist, t);
    camera.position.set(L.camX + ptr.cx * 0.45, L.camY + ptr.cy * 0.16, L.camZ);
    camera.lookAt(L.camX + ptr.cx * 0.1, L.lookY, 0);
    sky.position.copy(camera.position);
    renderer.render(scene, camera);
    if (opts.onKm) {
      const km = (t * KMH) / 3600;
      if (Math.abs(km - lastKm) > 0.001 || lastKm < 0) {
        lastKm = km;
        opts.onKm(km);
      }
    }
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    // time since the page opened: the ride (and the km counter) keeps going
    // while you read, and any frame is a pure function of the page clock
    clock = now / 1000;
    // frame-stepped capture can fast-forward without drawing
    if ((window as unknown as { __pfSkipRender?: boolean }).__pfSkipRender) return;
    const k = Math.min(1, dt * 2.5);
    ptr.cx += (ptr.x - ptr.cx) * k;
    ptr.cy += (ptr.y - ptr.cy) * k;
    // nothing moved (no time passed): skip the draw instead of repainting
    // an identical frame
    if (dt === 0 && !dirty) return;
    dirty = false;
    render(clock);
  }

  resize();
  render(clock);

  return {
    start() {
      if (running || opts.reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    setPointer(x, y) {
      ptr.x = x;
      ptr.y = y;
      dirty = true;
    },
    resize,
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      renderer.dispose();
    },
  };
}
