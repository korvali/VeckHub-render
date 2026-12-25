// Engine Animasi Stickman Standar 2-Bone IK
// Diadaptasi dari arsitektur IK arc2.js (solveTwoBoneInverseKinematics,
// drawTaperedLimb, drawSmoothSpine, drawHand, scarf physics) untuk render
// deterministik Remotion frame-by-frame.

export const clamp = (value, minValue, maxValue) =>
  Math.max(minValue, Math.min(maxValue, value));

export const lerp = (a, b, t) => a + (b - a) * t;

export const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

export const easeInOutSine = (t) =>
  -(Math.cos(Math.PI * clamp(t, 0, 1)) - 1) / 2;

export function shadeColor(hexColor, factor = 0.72) {
  if (!hexColor || hexColor[0] !== '#' || hexColor.length !== 7) return hexColor;
  const r = Math.round(parseInt(hexColor.slice(1, 3), 16) * factor);
  const g = Math.round(parseInt(hexColor.slice(3, 5), 16) * factor);
  const b = Math.round(parseInt(hexColor.slice(5, 7), 16) * factor);
  return `rgb(${r}, ${g}, ${b})`;
}

// Solver 2-Bone Inverse Kinematics standar (sama seperti di arc2.js)
export function solveTwoBoneInverseKinematics(
  anchorX,
  anchorY,
  targetX,
  targetY,
  len1,
  len2,
  bendDirection = 1
) {
  let dx = targetX - anchorX;
  let dy = targetY - anchorY;
  let dist = Math.hypot(dx, dy);
  const maxReach = len1 + len2 - 0.01;
  const minReach = Math.abs(len1 - len2) + 0.01;

  if (dist < 0.0001) {
    dx = 1;
    dy = 0;
    dist = 0.0001;
  }

  const clampedDist = clamp(dist, minReach, maxReach);
  const ux = dx / dist;
  const uy = dy / dist;

  const cosAngle = clamp(
    (len1 * len1 + clampedDist * clampedDist - len2 * len2) /
      (2 * len1 * clampedDist),
    -1,
    1
  );
  const sinAngle = Math.sqrt(Math.max(0, 1 - cosAngle * cosAngle));

  const px = -uy * bendDirection;
  const py = ux * bendDirection;

  return {
    x: anchorX + (ux * cosAngle + px * sinAngle) * len1,
    y: anchorY + (uy * cosAngle + py * sinAngle) * len1,
    tx: anchorX + ux * clampedDist,
    ty: anchorY + uy * clampedDist,
  };
}

export function drawTaperedLimb(ctx, x1, y1, x2, y2, w1, w2, color) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 0.001) return;

  const nx = -dy / len;
  const ny = dx / len;
  const r1 = w1 * 0.5;
  const r2 = w2 * 0.5;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
  ctx.lineTo(x2 + nx * r2, y2 + ny * r2);
  ctx.lineTo(x2 - nx * r2, y2 - ny * r2);
  ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x1, y1, r1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x2, y2, r2, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSmoothSpine(
  ctx,
  hipX,
  hipY,
  shX,
  shY,
  hipW,
  shW,
  color,
  curveOffset = 0
) {
  const midX = (hipX + shX) * 0.5 + curveOffset;
  const midY = (hipY + shY) * 0.5;
  const p1 = { x: lerp(hipX, midX, 0.5), y: lerp(hipY, midY, 0.5) };
  const p2 = { x: lerp(midX, shX, 0.5), y: lerp(midY, shY, 0.5) };

  drawTaperedLimb(ctx, hipX, hipY, p1.x, p1.y, hipW, lerp(hipW, shW, 0.35), color);
  drawTaperedLimb(ctx, p1.x, p1.y, p2.x, p2.y, lerp(hipW, shW, 0.35), lerp(hipW, shW, 0.7), color);
  drawTaperedLimb(ctx, p2.x, p2.y, shX, shY, lerp(hipW, shW, 0.7), shW, color);
}

export function drawHand(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// Syal dinamis deterministik (tanpa random/state antar frame)
function drawDynamicScarf(ctx, anchorX, anchorY, color, accent, timeSec, phase, scale, isSpeaking) {
  const segCount = 6;
  const segLen = 6.2 * scale;
  const nodes = [{ x: anchorX, y: anchorY }];
  const energy = isSpeaking ? 1.35 : 0.9;

  for (let i = 1; i < segCount; i++) {
    const prev = nodes[i - 1];
    const wave =
      Math.sin(timeSec * 4.4 + phase - i * 0.85) * (2.6 + i * 1.15) * energy * scale;
    const nx = prev.x - segLen * 0.94;
    const ny = prev.y + 1.9 * scale + wave * 0.28;
    nodes.push({ x: nx, y: ny });
  }

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 0; i < nodes.length - 1; i++) {
    const p1 = nodes[i];
    const p2 = nodes[i + 1];
    const prog = i / (nodes.length - 1);
    ctx.strokeStyle = i === nodes.length - 2 ? accent : color;
    ctx.lineWidth = lerp(5.4, 2.3, prog) * scale;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.quadraticCurveTo(p1.x, p1.y, (p1.x + p2.x) * 0.5, (p1.y + p2.y) * 0.5);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }
  ctx.restore();
}

// Pustaka Pose Natural untuk Percakapan Tanya-Jawab
function computeGesturePose(gesture, t, isSpeaking, phase) {
  const breathe = Math.sin(t * 2.1 + phase);
  const shift = Math.sin(t * 0.85 + phase * 1.7);
  const talkPulse = isSpeaking ? Math.sin(t * 8.2 + phase) : 0;
  const talkSlow = isSpeaking ? Math.sin(t * 4.1 + phase * 0.6) : 0;

  // Pose dasar (berdiri santai natural)
  const pose = {
    hipX: shift * 1.8,
    hipY: -48 + breathe * 1.35,
    torsoLean: 0.04 + breathe * 0.02 + shift * 0.015,
    headTilt: 0.0 + Math.sin(t * 1.4 + phase) * 0.035,
    lookUp: 0,
    frontFootX: 12,
    backFootX: -12,
    frontHandX: 15 + breathe * 0.9,
    frontHandY: -53 + breathe * 1.4,
    backHandX: -11 - breathe * 0.6,
    backHandY: -52 + breathe * 1.2,
    brow: 0, // -1 bingung/khawatir, 0 netral, +1 senang/antusias
    smile: 0.35,
    frontBend: 1,
    backBend: 1,
  };

  switch (gesture) {
    case 'confused_shrug':
      pose.torsoLean = -0.05 + talkSlow * 0.04;
      pose.headTilt = -0.14 + Math.sin(t * 2.6) * 0.06;
      pose.hipY = -47.5 + breathe * 1.4;
      pose.frontHandX = 25 + talkPulse * 3.5;
      pose.frontHandY = -72 + Math.sin(t * 3.8) * 3.5;
      pose.backHandX = -22 - talkSlow * 3.0;
      pose.backHandY = -70 + Math.cos(t * 3.6) * 3.5;
      pose.brow = -0.9;
      pose.smile = -0.1;
      break;

    case 'wave_welcome':
      pose.torsoLean = 0.06 + talkSlow * 0.03;
      pose.headTilt = 0.08 + Math.sin(t * 2.2) * 0.04;
      pose.frontHandX = 28 + Math.sin(t * 7.2) * 8.5;
      pose.frontHandY = -98 + Math.cos(t * 7.2) * 3.5;
      pose.backHandX = 10 + talkSlow * 3.5;
      pose.backHandY = -58 + talkPulse * 2.5;
      pose.brow = 0.7;
      pose.smile = 0.85;
      break;

    case 'ask_point_up':
      pose.torsoLean = 0.1 + talkSlow * 0.03;
      pose.headTilt = -0.1 + Math.sin(t * 2.4) * 0.04;
      pose.lookUp = 0.6;
      pose.frontHandX = 22 + talkPulse * 3.0;
      pose.frontHandY = -104 + Math.sin(t * 4.5) * 4.0;
      pose.backHandX = -9 + talkSlow * 2.0;
      pose.backHandY = -58 + breathe * 1.5;
      pose.brow = 0.2;
      pose.smile = 0.25;
      break;

    case 'explain_type':
      pose.torsoLean = 0.11 + talkSlow * 0.025;
      pose.headTilt = -0.04 + Math.sin(t * 3.2) * 0.04;
      pose.frontHandX = 25 + Math.sin(t * 9.5) * 3.5;
      pose.frontHandY = -66 + Math.cos(t * 11.0) * 2.8;
      pose.backHandX = 14 + Math.cos(t * 8.8) * 3.2;
      pose.backHandY = -65 + Math.sin(t * 10.2) * 2.8;
      pose.brow = 0.35;
      pose.smile = 0.55;
      break;

    case 'curious_lean':
      pose.hipX = 3.5 + shift * 1.4;
      pose.torsoLean = 0.15 + breathe * 0.02;
      pose.headTilt = -0.08 + Math.sin(t * 1.9 + phase) * 0.04;
      pose.lookUp = 0.45;
      pose.frontHandX = 14;
      pose.frontHandY = -62 + breathe * 1.4;
      pose.backHandX = -10;
      pose.backHandY = -56 + breathe * 1.1;
      pose.brow = 0.3;
      pose.smile = 0.45;
      break;

    case 'point_board':
    case 'point_board_big': {
      const big = gesture === 'point_board_big';
      pose.torsoLean = 0.09 + talkSlow * 0.03;
      pose.headTilt = -0.1 + Math.sin(t * 2.1) * 0.04;
      pose.lookUp = big ? 0.85 : 0.65;
      pose.frontHandX = (big ? 24 : 26) + Math.sin(t * 3.6) * 4;
      pose.frontHandY = (big ? -114 : -106) + Math.cos(t * 3.6) * 3.5;
      pose.backHandX = 12 + talkPulse * 3.0;
      pose.backHandY = -63 + talkSlow * 3.0;
      pose.brow = 0.45;
      pose.smile = 0.65;
      break;
    }

    case 'thinking_chin':
      pose.torsoLean = 0.02 + breathe * 0.015;
      pose.headTilt = -0.12 + Math.sin(t * 1.5) * 0.05;
      pose.lookUp = 0.35;
      pose.frontHandX = 10;
      pose.frontHandY = -80 + Math.sin(t * 3.0) * 1.2;
      pose.backHandX = -6;
      pose.backHandY = -62 + breathe * 1.0;
      pose.brow = -0.35;
      pose.smile = 0.1;
      break;

    case 'shrug_smile':
      pose.torsoLean = 0.01 + talkSlow * 0.03;
      pose.headTilt = 0.06 + Math.sin(t * 2.5) * 0.05;
      pose.frontHandX = 24 + talkPulse * 2.5;
      pose.frontHandY = -68 + Math.sin(t * 4.0) * 2.5;
      pose.backHandX = -20 - talkPulse * 2.0;
      pose.backHandY = -67 + Math.cos(t * 4.0) * 2.5;
      pose.brow = 0.25;
      pose.smile = 0.65;
      break;

    case 'count_fingers':
      pose.torsoLean = 0.07 + talkSlow * 0.02;
      pose.headTilt = 0.04 + Math.sin(t * 2.6) * 0.04;
      pose.frontHandX = 22 + Math.sin(t * 4.8) * 5;
      pose.frontHandY = -82 + Math.abs(Math.sin(t * 4.8)) * -8;
      pose.backHandX = 11 + talkSlow * 3;
      pose.backHandY = -62 + talkPulse * 3;
      pose.brow = 0.5;
      pose.smile = 0.7;
      break;

    case 'point_top':
      pose.torsoLean = 0.03;
      pose.headTilt = -0.18 + Math.sin(t * 2.0) * 0.03;
      pose.lookUp = 1.0;
      pose.frontHandX = 16 + Math.sin(t * 4.2) * 3;
      pose.frontHandY = -118 + Math.cos(t * 4.2) * 3;
      pose.backHandX = -12;
      pose.backHandY = -56;
      pose.brow = 0.4;
      pose.smile = 0.45;
      break;

    case 'friendly_outro':
      // Ending santai & natural: satu tangan melambai pelan, kaki tetap mantap di lantai
      pose.torsoLean = 0.04 + breathe * 0.015;
      pose.headTilt = 0.03 + Math.sin(t * 1.8 + phase) * 0.03;
      pose.lookUp = 0.15;
      pose.frontHandX = 24 + Math.sin(t * 3.8 + phase) * 3.2;
      pose.frontHandY = -92 + Math.cos(t * 3.8 + phase) * 2.0;
      pose.backHandX = -10 - breathe * 0.6;
      pose.backHandY = -52 + breathe * 1.2;
      pose.brow = 0.45;
      pose.smile = 0.72;
      break;

    case 'satisfied_nod':
      // Pendengar tenang & mengangguk puas, tanpa lompat-lompat
      pose.torsoLean = 0.05 + breathe * 0.015;
      pose.headTilt = Math.sin(t * 2.6 + phase) * 0.055 + 0.03;
      pose.lookUp = 0.3;
      pose.frontHandX = 16 + breathe * 0.9;
      pose.frontHandY = -62 + breathe * 1.2;
      pose.backHandX = -10 - breathe * 0.5;
      pose.backHandY = -52 + breathe * 1.0;
      pose.brow = 0.35;
      pose.smile = 0.68;
      break;

    case 'nod_agree':
      pose.torsoLean = 0.06 + breathe * 0.015;
      pose.headTilt = Math.sin(t * 4.2 + phase) * 0.09 + 0.04;
      pose.frontHandX = 14 + breathe * 1.0;
      pose.frontHandY = -56 + breathe * 1.4;
      pose.backHandX = -9;
      pose.backHandY = -53 + breathe * 1.2;
      pose.brow = 0.4;
      pose.smile = 0.65;
      break;

    case 'attentive_nod':
    default:
      pose.torsoLean = 0.05 + breathe * 0.018;
      pose.headTilt = Math.sin(t * 2.2 + phase) * 0.045;
      pose.frontHandX = 13 + breathe * 0.8;
      pose.frontHandY = -54 + breathe * 1.3;
      pose.backHandX = -10 - breathe * 0.7;
      pose.backHandY = -53 + breathe * 1.2;
      pose.brow = 0.15;
      pose.smile = 0.35;
      break;
  }

  // Sedikit ayunan tangan ekstra saat aktif bicara supaya terasa hidup
  if (isSpeaking) {
    pose.frontHandX += Math.sin(t * 5.4 + phase) * 2.2;
    pose.frontHandY += Math.cos(t * 6.2 + phase) * 2.6;
    pose.torsoLean += Math.sin(t * 2.9 + phase) * 0.025;
  }

  return pose;
}

function blendPoses(a, b, alpha) {
  const k = easeInOutSine(alpha);
  const out = {};
  for (const key of Object.keys(a)) {
    out[key] = lerp(a[key], b[key], k);
  }
  return out;
}

// Render 1 karakter stickman lengkap dengan IK, wajah ekspresif, syal, & lip-sync
export function drawIKStickman(ctx, opts) {
  const {
    x,
    baseY,
    scale = 1.65,
    facing = 1,
    bodyColor = '#e2e8f0',
    accent = '#22d3ee',
    scarfColor = '#0284c7',
    badgeLabel = '',
    isSpeaking = false,
    gesture = 'attentive_nod',
    prevGesture = 'attentive_nod',
    transitionAlpha = 1,
    timeSec = 0,
    phase = 0,
  } = opts;

  const pA = computeGesturePose(prevGesture, timeSec, isSpeaking, phase);
  const pB = computeGesturePose(gesture, timeSec, isSpeaking, phase);
  const pose = blendPoses(pA, pB, clamp(transitionAlpha, 0, 1));

  // Glow halus di bawah kaki pembicara aktif
  ctx.save();
  const shadowRx = (isSpeaking ? 38 : 30) * scale;
  ctx.fillStyle = isSpeaking
    ? `${accent}30`
    : 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(x, baseY + 3 * scale, shadowRx, 6.2 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isSpeaking) {
    ctx.strokeStyle = `${accent}88`;
    ctx.lineWidth = 2 * scale * 0.65;
    ctx.beginPath();
    ctx.ellipse(
      x,
      baseY + 3 * scale,
      (40 + Math.sin(timeSec * 6) * 3) * scale,
      7.2 * scale,
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }

  ctx.translate(x, baseY);
  ctx.scale(facing, 1);

  const s = scale;
  const backColor = shadeColor(bodyColor, 0.72);
  const hipX = pose.hipX * s;
  const hipY = pose.hipY * s;
  const torsoLen = 36 * s;
  const lean = pose.torsoLean;
  const shX = hipX + Math.sin(lean) * torsoLen;
  const shY = hipY - Math.cos(lean) * torsoLen;

  // Syal dinamis di belakang leher
  drawDynamicScarf(
    ctx,
    shX - 2 * s,
    shY + 3 * s,
    scarfColor,
    accent,
    timeSec,
    phase,
    s,
    isSpeaking
  );

  // Proporsi tulang IK (standar proporsional & natural)
  const thighLen = 25 * s;
  const shinLen = 24.5 * s;
  const upperArmLen = 20.5 * s;
  const forearmLen = 19.5 * s;

  const backKnee = solveTwoBoneInverseKinematics(
    hipX - 2.5 * s,
    hipY,
    pose.backFootX * s,
    -2.5 * s,
    thighLen,
    shinLen,
    -1
  );
  const frontKnee = solveTwoBoneInverseKinematics(
    hipX + 2.5 * s,
    hipY,
    pose.frontFootX * s,
    -2.5 * s,
    thighLen,
    shinLen,
    -1
  );

  // Kaki belakang
  drawTaperedLimb(ctx, hipX - 2.5 * s, hipY, backKnee.x, backKnee.y, 7.2 * s, 5.4 * s, backColor);
  drawTaperedLimb(ctx, backKnee.x, backKnee.y, backKnee.tx, backKnee.ty, 5.4 * s, 4.2 * s, backColor);
  drawTaperedLimb(ctx, backKnee.tx, backKnee.ty, backKnee.tx + 8.5 * s, -1.8 * s, 4.4 * s, 3.3 * s, backColor);

  // Lengan belakang (IK)
  const backElbow = solveTwoBoneInverseKinematics(
    shX - 2.5 * s,
    shY + 2 * s,
    pose.backHandX * s,
    pose.backHandY * s,
    upperArmLen,
    forearmLen,
    1
  );
  drawTaperedLimb(ctx, shX - 2.5 * s, shY + 2 * s, backElbow.x, backElbow.y, 5.6 * s, 4.5 * s, backColor);
  drawTaperedLimb(ctx, backElbow.x, backElbow.y, backElbow.tx, backElbow.ty, 4.5 * s, 3.7 * s, backColor);
  drawHand(ctx, backElbow.tx, backElbow.ty, 3.5 * s, backColor);

  // Kaki depan
  drawTaperedLimb(ctx, hipX + 2.5 * s, hipY, frontKnee.x, frontKnee.y, 7.5 * s, 5.6 * s, bodyColor);
  drawTaperedLimb(ctx, frontKnee.x, frontKnee.y, frontKnee.tx, frontKnee.ty, 5.6 * s, 4.4 * s, bodyColor);
  drawTaperedLimb(ctx, frontKnee.tx, frontKnee.ty, frontKnee.tx + 9.2 * s, -1.8 * s, 4.6 * s, 3.4 * s, bodyColor);

  // Torso tulang belakang halus
  drawSmoothSpine(ctx, hipX, hipY, shX, shY, 8.2 * s, 9.2 * s, bodyColor, -lean * 5.2 * s);

  // Aksen kerah syal
  ctx.strokeStyle = scarfColor;
  ctx.lineWidth = 5.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(shX - 5.5 * s, shY + 1.5 * s);
  ctx.lineTo(shX + 5.8 * s, shY + 2.2 * s);
  ctx.stroke();

  // Kepala dengan tilt natural
  const headR = 13.8 * s;
  const neckX = shX + Math.sin(lean * 0.75) * (headR + 5.2 * s);
  const neckY = shY - Math.cos(lean * 0.75) * (headR + 5.2 * s);

  ctx.save();
  ctx.translate(neckX, neckY);
  ctx.rotate(pose.headTilt - pose.lookUp * 0.08);

  // Aura lembut di kepala saat sedang bicara
  if (isSpeaking) {
    const aura = ctx.createRadialGradient(0, 0, headR * 0.7, 0, 0, headR * 1.9);
    aura.addColorStop(0, `${accent}36`);
    aura.addColorStop(1, `${accent}00`);
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, headR * 1.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dasar kepala
  ctx.fillStyle = bodyColor;
  ctx.strokeStyle = isSpeaking ? accent : 'rgba(15, 23, 42, 0.35)';
  ctx.lineWidth = (isSpeaking ? 2.2 : 1.2) * s * 0.65;
  ctx.beginPath();
  ctx.arc(0, 0, headR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Headphone / earpiece futuristik khas VeckHub
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.6 * s * 0.7;
  ctx.beginPath();
  ctx.arc(-headR * 0.78, 0.5 * s, 4.2 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(-headR * 0.78, 0.5 * s, 1.5 * s, 0, Math.PI * 2);
  ctx.fill();

  // Kedipan mata deterministik setiap ~3.6 detik
  const blinkCycle = (timeSec + phase * 1.1) % 3.6;
  const isBlinking = blinkCycle > 3.44;
  const eyeY = -1.6 * s - pose.lookUp * 1.6 * s;
  const eyeLeftX = 2.8 * s;
  const eyeRightX = 8.4 * s;

  ctx.fillStyle = '#0b1329';
  if (isBlinking) {
    ctx.strokeStyle = '#0b1329';
    ctx.lineWidth = 2.0 * s * 0.7;
    ctx.beginPath();
    ctx.moveTo(eyeLeftX - 1.8 * s, eyeY);
    ctx.lineTo(eyeLeftX + 1.8 * s, eyeY);
    ctx.moveTo(eyeRightX - 1.8 * s, eyeY);
    ctx.lineTo(eyeRightX + 1.8 * s, eyeY);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.ellipse(eyeLeftX, eyeY, 1.9 * s, 2.7 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(eyeRightX, eyeY, 1.8 * s, 2.6 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Kilau mata kecil
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(eyeLeftX + 0.5 * s, eyeY - 0.8 * s, 0.7 * s, 0, Math.PI * 2);
    ctx.arc(eyeRightX + 0.5 * s, eyeY - 0.8 * s, 0.7 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Alis ekspresif
  ctx.strokeStyle = '#0b1329';
  ctx.lineWidth = 1.8 * s * 0.7;
  ctx.lineCap = 'round';
  const browLift = pose.brow * -1.4 * s;
  const browAngle = pose.brow * 0.28;
  ctx.beginPath();
  ctx.moveTo(eyeLeftX - 2.3 * s, eyeY - 4.8 * s + browLift - browAngle * 3 * s);
  ctx.lineTo(eyeLeftX + 2.2 * s, eyeY - 4.8 * s + browLift + browAngle * 2.5 * s);
  ctx.moveTo(eyeRightX - 2.0 * s, eyeY - 4.8 * s + browLift + browAngle * 2.5 * s);
  ctx.lineTo(eyeRightX + 2.3 * s, eyeY - 4.8 * s + browLift - browAngle * 3 * s);
  ctx.stroke();

  // Mulut dengan lip-sync otomatis saat berbicara
  const mouthY = 5.6 * s;
  const mouthX = 5.5 * s;
  const mouthOpen = isSpeaking
    ? clamp(0.28 + Math.abs(Math.sin(timeSec * 15.5 + phase)) * 0.65, 0, 1)
    : 0;

  if (mouthOpen > 0.12) {
    ctx.fillStyle = '#0b1329';
    ctx.beginPath();
    ctx.ellipse(
      mouthX,
      mouthY,
      (3.0 + mouthOpen * 0.9) * s,
      (1.2 + mouthOpen * 2.5) * s,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.ellipse(mouthX, mouthY + mouthOpen * 1.1 * s, 1.8 * s, 0.9 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#0b1329';
    ctx.lineWidth = 1.8 * s * 0.7;
    ctx.beginPath();
    ctx.moveTo(mouthX - 3.2 * s, mouthY);
    ctx.quadraticCurveTo(mouthX, mouthY + pose.smile * 3.0 * s, mouthX + 3.2 * s, mouthY);
    ctx.stroke();
  }

  ctx.restore(); // selesai transform kepala

  // Lengan depan (IK)
  const frontElbow = solveTwoBoneInverseKinematics(
    shX + 1.5 * s,
    shY + 2 * s,
    pose.frontHandX * s,
    pose.frontHandY * s,
    upperArmLen,
    forearmLen,
    1
  );
  drawTaperedLimb(ctx, shX + 1.5 * s, shY + 2 * s, frontElbow.x, frontElbow.y, 6.0 * s, 4.7 * s, bodyColor);
  drawTaperedLimb(ctx, frontElbow.x, frontElbow.y, frontElbow.tx, frontElbow.ty, 4.7 * s, 3.8 * s, bodyColor);
  drawHand(ctx, frontElbow.tx, frontElbow.ty, 3.7 * s, bodyColor);

  ctx.restore();

  // Label nama kecil di bawah kaki (dalam koordinat normal agar tidak terbalik)
  if (badgeLabel) {
    ctx.save();
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = isSpeaking ? accent : 'rgba(226, 232, 240, 0.52)';
    ctx.fillText(badgeLabel, x, baseY + 38);
    ctx.restore();
  }
}

// Latar hujan terminal (terinspirasi dari easter egg VeckHub --hujan di veckhub.js)
export function drawTerminalRain(ctx, width, height, timeSec, intensity = 1) {
  const dropCount = Math.floor(68 * clamp(intensity, 0, 1));
  ctx.save();
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < dropCount; i++) {
    const seedX = ((i * 97.31) % 1) * width;
    const speed = 380 + (i % 5) * 95;
    const len = 14 + (i % 4) * 7;
    const y = ((timeSec * speed + i * 73.7) % (height + 40)) - 20;
    const alpha = (0.18 + (i % 3) * 0.14) * intensity;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(seedX, y);
    ctx.lineTo(seedX - 2.4, y + len);
    ctx.stroke();
  }
  ctx.restore();
}
