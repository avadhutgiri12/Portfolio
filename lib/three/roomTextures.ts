import * as THREE from "three";
import { JOURNEY_TIMELINE, LIMITS_POSTER, STICKY_NOTES } from "@/data/roomContent";

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return { canvas, ctx };
}

function toTexture(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createWoodFloorTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = "#4c2f23";
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  const tones = ["#4a2d21", "#543528", "#43281d", "#5a392b", "#4e3124"];
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 140;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      ctx.fillStyle = tones[(row * 3 + col + 6) % tones.length];
      ctx.fillRect(x, y, 254, plankH - 2);

      // Subtle wood grain lines
      ctx.strokeStyle = "rgba(255,215,180,0.045)";
      ctx.lineWidth = 1.5;
      for (let g = 0; g < 6; g++) {
        ctx.beginPath();
        const gy = y + 8 + g * 9;
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(x + 80, gy + ((g % 2) * 4 - 2), x + 170, gy - ((g % 2) * 4 - 2), x + 254, gy);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(18,9,6,0.45)";
      ctx.fillRect(x + 254, y, 2, plankH);
    }
    ctx.fillStyle = "rgba(18,9,6,0.5)";
    ctx.fillRect(0, y + plankH - 2, 512, 2);
  }
  return toTexture(canvas, 3, 3);
}

export function createWainscotingTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 256);
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#243b8f");
  grad.addColorStop(1, "#18296a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Trim rail
  ctx.fillStyle = "#314ba6";
  ctx.fillRect(0, 0, 512, 18);
  ctx.fillStyle = "#111c4d";
  ctx.fillRect(0, 18, 512, 6);

  // Recessed molded panels
  for (let i = 0; i < 4; i++) {
    const px = i * 128 + 14;
    ctx.strokeStyle = "#3451b0";
    ctx.lineWidth = 5;
    ctx.strokeRect(px, 42, 100, 178);
    ctx.strokeStyle = "rgba(10,16,45,0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(px + 6, 48, 88, 166);
  }
  // Baseboard
  ctx.fillStyle = "#101a42";
  ctx.fillRect(0, 232, 512, 24);
  return toTexture(canvas, 3, 1);
}

export function createStarryRugTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);

  // Outer warm orange border
  ctx.beginPath();
  ctx.arc(256, 256, 250, 0, Math.PI * 2);
  ctx.fillStyle = "#d9884a";
  ctx.fill();

  // Inner midnight navy field
  ctx.beginPath();
  ctx.arc(256, 256, 234, 0, Math.PI * 2);
  const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 234);
  g.addColorStop(0, "#243573");
  g.addColorStop(1, "#16214f");
  ctx.fillStyle = g;
  ctx.fill();

  // Concentric orbit rings
  ctx.strokeStyle = "rgba(244, 208, 134, 0.58)";
  ctx.lineWidth = 2.5;
  for (const r of [196, 152, 98]) {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Compass ticks
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const x1 = 256 + Math.cos(a) * 196;
    const y1 = 256 + Math.sin(a) * 196;
    const x2 = 256 + Math.cos(a) * 214;
    const y2 = 256 + Math.sin(a) * 214;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Crescent moon center-left
  ctx.fillStyle = "#f4cf86";
  ctx.beginPath();
  ctx.arc(228, 252, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1e2e66";
  ctx.beginPath();
  ctx.arc(244, 244, 40, 0, Math.PI * 2);
  ctx.fill();

  // Little Saturn
  ctx.fillStyle = "#e68f68";
  ctx.beginPath();
  ctx.arc(330, 198, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#f4cf86";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(330, 198, 32, 9, -0.35, 0, Math.PI * 2);
  ctx.stroke();

  // Sparkle stars
  const drawStar = (x: number, y: number, r: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.3;
      const a = (i / 8) * Math.PI * 2;
      if (i === 0) ctx.moveTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
      else ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
  };
  const stars = [
    [152, 168, 12],
    [354, 314, 14],
    [168, 336, 9],
    [292, 122, 10],
    [250, 392, 11],
    [122, 260, 8],
    [390, 246, 8],
    [310, 290, 7],
  ];
  for (const [x, y, r] of stars) drawStar(x, y, r, "#f7d996");

  // Tiny dots
  ctx.fillStyle = "rgba(255,235,190,0.8)";
  for (let i = 0; i < 36; i++) {
    const a = (i * 2.39996) % (Math.PI * 2);
    const rr = 40 + ((i * 37) % 180);
    ctx.beginPath();
    ctx.arc(256 + Math.cos(a) * rr, 256 + Math.sin(a) * rr, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  return toTexture(canvas);
}

export function createWindowSkyTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(1024, 512);
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#0b1a42");
  grad.addColorStop(0.55, "#153674");
  grad.addColorStop(1, "#2a5ea3");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle stars
  for (let i = 0; i < 85; i++) {
    const x = (i * 197 + 43) % 1024;
    const y = (i * 113 + 19) % 300;
    const r = i % 5 === 0 ? 2.1 : 1.1;
    ctx.fillStyle = `rgba(255,248,220,${0.35 + (i % 5) * 0.12})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moon glow + full moon
  const moonX = 430;
  const moonY = 170;
  const glow = ctx.createRadialGradient(moonX, moonY, 30, moonX, moonY, 210);
  glow.addColorStop(0, "rgba(255, 240, 198, 0.55)");
  glow.addColorStop(0.4, "rgba(180, 210, 255, 0.2)");
  glow.addColorStop(1, "rgba(180, 210, 255, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 512);

  ctx.fillStyle = "#f7eccb";
  ctx.beginPath();
  ctx.arc(moonX, moonY, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(205, 192, 160, 0.28)";
  ctx.beginPath();
  ctx.arc(moonX - 18, moonY - 12, 16, 0, Math.PI * 2);
  ctx.arc(moonX + 20, moonY + 14, 12, 0, Math.PI * 2);
  ctx.arc(moonX + 8, moonY - 26, 9, 0, Math.PI * 2);
  ctx.fill();

  // Soft stylized night clouds
  const cloud = (cx: number, cy: number, s: number, alpha: number) => {
    ctx.fillStyle = `rgba(72, 122, 188, ${alpha})`;
    ctx.beginPath();
    ctx.arc(cx, cy, 42 * s, 0, Math.PI * 2);
    ctx.arc(cx + 42 * s, cy - 14 * s, 50 * s, 0, Math.PI * 2);
    ctx.arc(cx + 92 * s, cy, 38 * s, 0, Math.PI * 2);
    ctx.arc(cx - 42 * s, cy + 8 * s, 32 * s, 0, Math.PI * 2);
    ctx.fill();
  };
  cloud(190, 265, 1.15, 0.55);
  cloud(680, 240, 1.25, 0.5);
  cloud(860, 310, 1.0, 0.45);
  cloud(310, 340, 0.9, 0.35);

  // Far skyline silhouette
  const farBuildings = [
    [0, 380, 75], [68, 355, 60], [122, 390, 82], [200, 340, 68],
    [262, 370, 90], [348, 395, 70], [412, 360, 88], [492, 328, 72],
    [558, 365, 84], [634, 310, 92], [718, 350, 78], [790, 372, 90],
    [872, 338, 86], [950, 376, 80],
  ];
  ctx.fillStyle = "#162e5e";
  for (const [bx, by, bw] of farBuildings) ctx.fillRect(bx, by, bw, 512 - by);

  // Near skyline with glowing windows
  const nearBuildings = [
    [15, 405, 85], [115, 370, 96], [225, 412, 78], [312, 386, 102],
    [435, 418, 76], [528, 342, 112], [656, 360, 98], [770, 392, 105],
    [892, 374, 120],
  ];
  for (const [bx, by, bw] of nearBuildings) {
    ctx.fillStyle = "#0e1e40";
    ctx.fillRect(bx, by, bw, 512 - by);
    for (let wy = by + 16; wy < 498; wy += 20) {
      for (let wx = bx + 12; wx < bx + bw - 14; wx += 18) {
        const hash = ((wx * 13 + wy * 7) % 19);
        if (hash < 4) {
          ctx.fillStyle = hash === 0 ? "rgba(255,214,130,0.85)" : "rgba(155,205,255,0.45)";
          ctx.fillRect(wx, wy, 7, 10);
        }
      }
    }
  }
  return toTexture(canvas);
}

export function createJourneyPosterTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(640, 440);
  // Warm cream paper
  ctx.fillStyle = "#ece1d2";
  ctx.fillRect(0, 0, 640, 440);
  ctx.strokeStyle = "rgba(80,55,40,0.14)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 624, 424);

  // Corner pins
  for (const [px, py] of [[24, 24], [616, 24], [24, 416], [616, 416]]) {
    ctx.fillStyle = "#d96b4d";
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#221b18";
  ctx.font = "800 28px sans-serif";
  ctx.fillText("MY JOURNEY SO FAR", 36, 58);

  ctx.fillStyle = "#7a6a60";
  ctx.font = "500 13px sans-serif";
  ctx.fillText("From curiosity to live ML systems and full-stack web apps", 36, 80);

  ctx.fillStyle = "#c45a3d";
  ctx.font = "700 12px monospace";
  ctx.fillText("2020 — PRESENT", 500, 56);

  // Timeline line
  ctx.strokeStyle = "#d46a4a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(42, 166);
  ctx.lineTo(598, 166);
  ctx.stroke();

  JOURNEY_TIMELINE.forEach((item, i) => {
    const x = 40 + i * 116;
    if (item.badge) {
      ctx.fillStyle = "rgba(217, 107, 77, 0.14)";
      ctx.fillRect(x - 6, 110, 112, 245);
    }
    ctx.fillStyle = "#8a786e";
    ctx.font = "700 10px monospace";
    ctx.fillText(item.tag.slice(0, 12), x, 130);

    ctx.fillStyle = item.badge ? "#d45a3b" : "#241d19";
    ctx.font = "800 24px sans-serif";
    ctx.fillText(item.year, x, 155);

    ctx.fillStyle = "#d46a4a";
    ctx.beginPath();
    ctx.arc(x + 12, 166, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#221b18";
    ctx.font = "700 11px sans-serif";
    const shortTitle = item.title.length > 15 ? item.title.slice(0, 14) + "…" : item.title;
    ctx.fillText(shortTitle, x, 198);

    ctx.fillStyle = "#5c4f48";
    ctx.font = "500 9.5px sans-serif";
    const words = item.detail.split(" ");
    let line = "";
    let ly = 220;
    for (const w of words) {
      if ((line + " " + w).length > 15) {
        ctx.fillText(line.trim(), x, ly);
        line = w;
        ly += 14;
        if (ly > 340) break;
      } else {
        line += " " + w;
      }
    }
    if (line.trim() && ly <= 340) ctx.fillText(line.trim(), x, ly);
  });

  // Footer track labels
  ctx.fillStyle = "#e0d3c2";
  ctx.fillRect(36, 378, 568, 30);
  ctx.fillStyle = "#6e5d53";
  ctx.font = "700 11px monospace";
  ctx.fillText("COMPUTER SCIENCE   ·   MACHINE LEARNING   ·   FULL-STACK   ·   @TECHIE.ADDY", 52, 398);

  return toTexture(canvas);
}

export function createLimitsPosterTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(320, 440);
  const g = ctx.createLinearGradient(0, 0, 0, 440);
  g.addColorStop(0, "#120705");
  g.addColorStop(0.5, "#3b1708");
  g.addColorStop(0.75, "#9e4810");
  g.addColorStop(1, "#180a04");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 320, 440);

  // Subtle light shaft
  const shaft = ctx.createRadialGradient(160, 220, 15, 160, 220, 210);
  shaft.addColorStop(0, "rgba(255, 196, 92, 0.55)");
  shaft.addColorStop(1, "rgba(255, 120, 20, 0)");
  ctx.fillStyle = shaft;
  ctx.fillRect(0, 0, 320, 440);

  // Energy arc
  ctx.strokeStyle = "rgba(255, 228, 150, 0.65)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(160, 320, 110, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255, 232, 185, 0.8)";
  ctx.font = "700 12px monospace";
  ctx.fillText(LIMITS_POSTER.subline, 160, 178);

  ctx.fillStyle = "#fff5e4";
  ctx.font = "900 66px sans-serif";
  ctx.fillText(LIMITS_POSTER.headline, 160, 240);

  ctx.fillStyle = "rgba(255, 232, 185, 0.7)";
  ctx.font = "600 11px monospace";
  ctx.fillText("SHIP · LEARN · REPEAT", 160, 386);
  ctx.strokeStyle = "rgba(255, 195, 110, 0.45)";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 314, 434);
  return toTexture(canvas);
}

export function createPolaroidStripTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(160, 440);
  ctx.fillStyle = "#f2ece4";
  ctx.fillRect(0, 0, 160, 440);
  const colors = [
    ["#2f4580", "#f4b961"],
    ["#1d3d4a", "#78d5c2"],
    ["#4f2c6e", "#f69ca0"],
  ];
  for (let i = 0; i < 3; i++) {
    const y = 16 + i * 136;
    const g = ctx.createLinearGradient(16, y, 144, y + 112);
    g.addColorStop(0, colors[i][0]);
    g.addColorStop(1, colors[i][1]);
    ctx.fillStyle = g;
    ctx.fillRect(16, y, 128, 112);

    // Stylized silhouette figure
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.arc(80, y + 44, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(80, y + 102, 34, Math.PI, Math.PI * 2);
    ctx.fill();
  }
  return toTexture(canvas);
}

export function createNoticeBoardTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 384);
  // Warm dusky rose-mauve board matching video
  const g = ctx.createLinearGradient(0, 0, 512, 384);
  g.addColorStop(0, "#7c4767");
  g.addColorStop(1, "#5c3450");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 384);

  const positions = [
    [138, 112],
    [354, 108],
    [146, 266],
    [358, 262],
  ];
  STICKY_NOTES.forEach((n, i) => {
    const [cx, cy] = positions[i];
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((n.rotate * Math.PI) / 180);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(-70 + 6, -62 + 8, 140, 124);
    ctx.fillStyle = n.bg;
    ctx.fillRect(-70, -62, 140, 124);
    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(-70, -62, 140, 18);

    ctx.fillStyle = n.ink;
    ctx.font = "700 8px monospace";
    ctx.fillText(n.kicker.slice(0, 18), -58, -32);
    ctx.font = "800 13px sans-serif";
    const tWords = n.title.split(" ");
    let tl = "";
    let ty = -10;
    for (const w of tWords) {
      if ((tl + " " + w).length > 15) {
        ctx.fillText(tl.trim(), -58, ty);
        tl = w;
        ty += 16;
      } else {
        tl += " " + w;
      }
    }
    if (tl.trim()) ctx.fillText(tl.trim(), -58, ty);
    ctx.font = "500 9px sans-serif";
    ctx.fillText("Click to read →", -58, 44);
    ctx.restore();
  });
  return toTexture(canvas);
}

export function createCrtScreenTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 360);
  const g = ctx.createLinearGradient(0, 0, 512, 360);
  g.addColorStop(0, "#d8e6ff");
  g.addColorStop(0.5, "#e6d8ff");
  g.addColorStop(1, "#ffdbd0");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 360);

  // Top bar
  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.fillRect(0, 0, 512, 30);
  ctx.fillStyle = "#2b2540";
  ctx.font = "700 12px sans-serif";
  ctx.fillText("Avadhut Giri", 16, 20);
  ctx.textAlign = "right";
  ctx.fillText("OS v2.6", 496, 20);
  ctx.textAlign = "left";

  // Two cute folders matching video
  const drawFolder = (fx: number, fy: number, title: string, count: string, badge: string, badgeCol: string) => {
    // Tab behind
    ctx.fillStyle = "#c9d2eb";
    ctx.fillRect(fx, fy - 14, 72, 24);
    // Mini peeking cards
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(fx + 14, fy - 24, 42, 36);
    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(fx + 62, fy - 30, 44, 40);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(fx + 108, fy - 22, 38, 34);
    // Front folder face
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.beginPath();
    ctx.roundRect(fx, fy, 160, 108, 16);
    ctx.fill();
    ctx.fillStyle = "#4b5563";
    ctx.font = "700 14px monospace";
    ctx.fillText(count, fx + 18, fy + 32);
    ctx.fillStyle = "#eef2ff";
    ctx.beginPath();
    ctx.roundRect(fx + 82, fy + 16, 64, 22, 11);
    ctx.fill();
    ctx.fillStyle = badgeCol;
    ctx.font = "700 11px sans-serif";
    ctx.fillText(badge, fx + 94, fy + 31);
    ctx.fillStyle = "#1f2033";
    ctx.font = "800 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(title, fx + 80, fy + 134);
    ctx.textAlign = "left";
  };

  drawFolder(68, 130, "Case Studies", "3", "Live", "#2563eb");
  drawFolder(284, 130, "Labs & Hire", "6+", "Open", "#16a34a");
  return toTexture(canvas);
}

export function createCuttingMatTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 320);
  ctx.fillStyle = "#4d86c4";
  ctx.fillRect(0, 0, 512, 320);

  ctx.strokeStyle = "rgba(218, 240, 255, 0.34)";
  ctx.lineWidth = 1;
  for (let x = 24; x <= 488; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.lineTo(x, 300);
    ctx.stroke();
  }
  for (let y = 20; y <= 300; y += 24) {
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(488, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(235, 246, 255, 0.72)";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(18, 18, 476, 284);
  return toTexture(canvas);
}

export function createEnvelopeTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 170);
  ctx.fillStyle = "#f2e8da";
  ctx.fillRect(0, 0, 256, 170);
  ctx.strokeStyle = "#d5c6b3";
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 248, 162);
  ctx.beginPath();
  ctx.moveTo(4, 4);
  ctx.lineTo(128, 96);
  ctx.lineTo(252, 4);
  ctx.stroke();
  // Red wax seal
  ctx.fillStyle = "#b92b27";
  ctx.beginPath();
  ctx.arc(128, 96, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8c1d1a";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "#f8d4d2";
  ctx.font = "800 18px serif";
  ctx.textAlign = "center";
  ctx.fillText("A", 128, 102);
  return toTexture(canvas);
}

export function createHandheldScreenTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 320);
  const g = ctx.createLinearGradient(0, 0, 0, 320);
  g.addColorStop(0, "#cfe8ff");
  g.addColorStop(1, "#e8f6ff");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 320);

  // Tiny pixel grass strip at bottom
  ctx.fillStyle = "#6bbf59";
  ctx.fillRect(0, 272, 256, 48);
  ctx.fillStyle = "#529a43";
  ctx.fillRect(0, 290, 256, 30);

  ctx.textAlign = "center";
  ctx.fillStyle = "#4b71a8";
  ctx.font = "700 11px monospace";
  ctx.fillText("AVADHUT PRESENTS", 128, 56);
  ctx.fillStyle = "#2b7de9";
  ctx.font = "900 44px monospace";
  ctx.fillText("LINK", 128, 134);
  ctx.fillText("QUEST", 128, 178);
  ctx.fillStyle = "#dc2626";
  ctx.font = "800 14px monospace";
  ctx.fillText("▶ START GAME", 128, 224);
  ctx.fillStyle = "#475569";
  ctx.font = "700 12px monospace";
  ctx.fillText("6 SOCIAL HOUSES", 128, 248);
  return toTexture(canvas);
}

export function createStoryBookCoverTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 340);
  ctx.fillStyle = "#efe2cf";
  ctx.fillRect(0, 0, 256, 340);
  ctx.strokeStyle = "#c96a42";
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 236, 320);
  ctx.fillStyle = "#31241c";
  ctx.textAlign = "center";
  ctx.font = "700 32px serif";
  ctx.fillText("About me", 128, 150);
  ctx.fillStyle = "#c96a42";
  ctx.font = "600 16px sans-serif";
  ctx.fillText("★", 128, 200);
  ctx.fillStyle = "#6e5a4d";
  ctx.font = "600 12px monospace";
  ctx.fillText("AVADHUT GIRI", 128, 260);
  return toTexture(canvas);
}
