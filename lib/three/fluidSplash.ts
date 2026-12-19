/**
 * Real-time GPU fluid ink-splash canvas for the hero backdrop.
 * Renders an organic, FBM-displaced metaball pool that breathes at rest and
 * flows, stretches, and ripples around the pointer when hovered.
 */

export type FluidHandle = {
  start: () => void;
  stop: () => void;
  resize: () => void;
  setPointer: (clientX: number, clientY: number) => void;
  clearPointer: () => void;
  dispose: () => void;
};

const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uHover;
uniform vec4 uNodes[10];

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = rot * p * 2.05;
    a *= 0.5;
  }
  return v;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);

  // Ambient multi-lobed liquid pool
  float d = 10.0;
  for (int i = 0; i < 4; i++) {
    vec4 n = uNodes[i];
    float dist = length(uv - n.xy) - n.z;
    d = smin(d, dist, 0.24);
  }

  // Cursor-trailing fluid droplets merge when hovered
  if (uHover > 0.002) {
    for (int i = 4; i < 10; i++) {
      vec4 n = uNodes[i];
      float r = n.z * uHover;
      if (r > 0.001) {
        float dist = length(uv - n.xy) - r;
        d = smin(d, dist, 0.19);
      }
    }
  }

  // Organic painterly brush-edge displacement
  float n1 = fbm(uv * 3.1 + vec2(uTime * 0.14, -uTime * 0.10));
  float n2 = fbm(uv * 7.2 - vec2(uTime * 0.22, uTime * 0.17));
  float edge = d + (n1 - 0.5) * 0.16 + (n2 - 0.5) * 0.055;

  float alpha = 1.0 - smoothstep(-0.006, 0.006, edge);
  if (alpha < 0.004) discard;

  // Cool alabaster (#f3f5f8) premultiplied output
  vec3 paper = vec3(0.9529, 0.9608, 0.9725);
  gl_FragColor = vec4(paper * alpha, alpha);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function createFluidSplash(canvas: HTMLCanvasElement, options?: { reduced?: boolean }): FluidHandle | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTime = gl.getUniformLocation(prog, "uTime");
  const uHover = gl.getUniformLocation(prog, "uHover");
  const uNodes = gl.getUniformLocation(prog, "uNodes");

  const nodes = new Float32Array(10 * 4);
  const trailX = new Float32Array(6);
  const trailY = new Float32Array(6);
  const trailVX = new Float32Array(6);
  const trailVY = new Float32Array(6);
  const trailRadii = [0.16, 0.13, 0.105, 0.085, 0.065, 0.048];

  let width = 1;
  let height = 1;
  let minDim = 1;
  let running = false;
  let rafId = 0;
  let simTime = 0;
  let lastNow = 0;
  let pointerX = 0.2;
  let pointerY = 0.05;
  let pointerInside = false;
  let hoverBlend = 0;
  let speedBoost = 0;
  let lastPX = 0;
  let lastPY = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width * dpr));
    height = Math.max(1, Math.round(rect.height * dpr));
    minDim = Math.min(width, height);
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  };

  const stepPhysics = (dt: number) => {
    simTime += dt;
    const targetHover = pointerInside ? 1 : 0;
    hoverBlend += (targetHover - hoverBlend) * Math.min(1, dt * (pointerInside ? 7.5 : 3.5));
    speedBoost *= Math.pow(0.05, dt);

    // 4 subtle ambient pools that slowly drift behind the centerpiece
    const t = simTime;
    const pScale = height > width ? Math.min(1.42, Math.max(1.18, (height / Math.max(1, width)) * 0.65)) : 1.0;
    const ax0 = (0.11 * Math.cos(t * 0.28) + 0.04) * pScale;
    const ay0 = 0.06 * Math.sin(t * 0.34) - 0.02;
    nodes[0] = ax0;
    nodes[1] = ay0;
    nodes[2] = (0.195 + 0.018 * Math.sin(t * 0.5)) * pScale;
    nodes[3] = 1;

    nodes[4] = (-0.12 * Math.sin(t * 0.24) - 0.03) * pScale;
    nodes[5] = 0.07 * Math.cos(t * 0.31) + 0.01;
    nodes[6] = (0.15 + 0.015 * Math.cos(t * 0.45)) * pScale;
    nodes[7] = 1;

    nodes[8] = (0.15 * Math.sin(t * 0.21 + 1.4) + 0.04) * pScale;
    nodes[9] = -0.09 * Math.cos(t * 0.27 + 0.8);
    nodes[10] = (0.13 + 0.015 * Math.sin(t * 0.6 + 1.0)) * pScale;
    nodes[11] = 1;

    nodes[12] = -0.09 * Math.cos(t * 0.33 + 2.1) * pScale;
    nodes[13] = -0.09 * Math.sin(t * 0.22 + 1.2) - 0.02;
    nodes[14] = 0.115 * pScale;
    nodes[15] = 1;

    // 6 spring-damper trailing cursor droplets
    const stiffness = 175;
    const damping = 16;
    for (let i = 0; i < 6; i++) {
      const tx = i === 0 ? pointerX : trailX[i - 1];
      const ty = i === 0 ? pointerY : trailY[i - 1];
      const k = stiffness * (1 - i * 0.11);
      const d = damping * (1 - i * 0.07);
      const ax = (tx - trailX[i]) * k - trailVX[i] * d;
      const ay = (ty - trailY[i]) * k - trailVY[i] * d;
      trailVX[i] += ax * dt;
      trailVY[i] += ay * dt;
      trailX[i] += trailVX[i] * dt;
      trailY[i] += trailVY[i] * dt;

      const baseIdx = (4 + i) * 4;
      nodes[baseIdx] = trailX[i];
      nodes[baseIdx + 1] = trailY[i];
      nodes[baseIdx + 2] = trailRadii[i] + (i === 0 ? speedBoost * 0.08 : speedBoost * 0.03);
      nodes[baseIdx + 3] = 1;
    }
  };

  const draw = () => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, width, height);
    gl.uniform1f(uTime, simTime);
    gl.uniform1f(uHover, hoverBlend);
    gl.uniform4fv(uNodes, nodes);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const loop = (now: number) => {
    if (!running) return;
    const dt = lastNow ? Math.min(0.032, Math.max(0.004, (now - lastNow) / 1000)) : 0.016;
    lastNow = now;
    stepPhysics(dt);
    draw();
    rafId = requestAnimationFrame(loop);
  };

  resize();
  stepPhysics(0.016);
  draw();

  return {
    start: () => {
      if (options?.reduced || running) return;
      running = true;
      lastNow = 0;
      rafId = requestAnimationFrame(loop);
    },
    stop: () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    },
    resize,
    setPointer: (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = width / Math.max(1, rect.width);
      const sx = (clientX - rect.left) * dpr;
      const sy = (rect.height - (clientY - rect.top)) * dpr;
      const nx = (sx - 0.5 * width) / minDim;
      const ny = (sy - 0.5 * height) / minDim;

      if (!pointerInside) {
        for (let i = 0; i < 6; i++) {
          trailX[i] = nx;
          trailY[i] = ny;
          trailVX[i] = 0;
          trailVY[i] = 0;
        }
        lastPX = nx;
        lastPY = ny;
      } else {
        const dist = Math.hypot(nx - lastPX, ny - lastPY);
        speedBoost = Math.min(1.0, speedBoost * 0.7 + dist * 3.8);
        lastPX = nx;
        lastPY = ny;
      }

      pointerX = nx;
      pointerY = ny;
      pointerInside = true;
    },
    clearPointer: () => {
      pointerInside = false;
    },
    dispose: () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}
