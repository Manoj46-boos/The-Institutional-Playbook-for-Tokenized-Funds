/**
 * TOK — THE TOKENIZED-FUNDS SCENES, part one.
 * The cold open and the plumbing chapter: the Saturday rail, the
 * tokenized-fund stack, the settlement race, the whitelist gate and the
 * register-vs-ledger duality.
 */

import { SceneCtx } from './scene-context';
import { clamp01, easeOutCubic, easeInOutSine, fmtCountUp } from './easing';
import {
  PALETTE, rgba, card,
  roundRect, FONT_DISPLAY, FONT_UI,
  TYPE_FLOOR, LABEL_FLOOR,
} from './theme';
import { impactRing } from './effects';
import { registerRect, registerText } from './collision';
import { registerHeroObject } from './composition';
import { sourceTag, wrapText } from './charts';
import { tokBg, sideHost, qChip, tokKicker } from './scenes-tok-core';
import { RIG } from './perception';

// ── 01 · the Saturday rail: the hook scene ───────────────────────────────────

export function sundayRailScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'gold', true, true);
  tokKicker(ctx, 'SATURDAY, MARCH 2025 \u2014 A FUND MOVES', t);

  // the rail — a two-node ledger chain spanning the frame's middle band
  const x0 = W * 0.13, x1 = W * 0.60;
  const railY = H * 0.52;
  const rp = clamp01((t - 240) / 800);
  if (rp > 0) {
    ctx.save();
    // the rail's brass hairline
    ctx.strokeStyle = rgba(PALETTE.gold, 0.5 + 0.25 * rp);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x0, railY);
    ctx.lineTo(x0 + (x1 - x0) * easeOutCubic(rp), railY);
    ctx.stroke();
    ctx.restore();
  }
  // the two nodes — "FROM" and "TO" vault plates with a moving value disc
  const nodes = [
    { x: x0, label: 'FUND A', tone: 'gold' },
    { x: x1, label: 'FUND B', tone: 'up' },
  ];
  nodes.forEach((N, ni) => {
    const np = clamp01((t - 300 - ni * 220) / 520);
    if (np <= 0) return;
    ctx.save();
    ctx.globalAlpha = np;
    const nw = 300, nh = 150;
    const nx = N.x - (ni === 0 ? 0 : nw), ny = railY - nh / 2;
    card(ctx, nx, ny, nw, nh, { r: 16 });
    // the node's ledger ring
    ctx.strokeStyle = rgba(N.tone === 'gold' ? PALETTE.goldDisplay : PALETTE.upVivid, 0.7);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(nx + nw / 2, ny + 52, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = N.tone === 'gold' ? PALETTE.goldDisplay : PALETTE.upVivid;
    ctx.beginPath();
    ctx.arc(nx + nw / 2, ny + 52, 12 + Math.sin(t / 700 + ni * 2.2) * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(N.label, nx + nw / 2, ny + 112);
    ctx.restore();
    registerRect(`rail:node${ni}`, nx, ny, nw, nh);
  });
  // the moving value disc — $211M riding the rail (the film's hero event)
  {
    const mv = clamp01((t - 900) / 1400);
    if (mv > 0) {
      const mx = x0 + (x1 - x0) * easeInOutSine(Math.min(1, mv * 1.12));
      ctx.save();
      // the trail
      const tr = ctx.createLinearGradient(x0, 0, mx, 0);
      tr.addColorStop(0, rgba(PALETTE.goldDisplay, 0));
      tr.addColorStop(1, rgba(PALETTE.goldDisplay, 0.35));
      ctx.strokeStyle = tr;
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(x0, railY);
      ctx.lineTo(mx, railY);
      ctx.stroke();
      // the disc — a struck coin
      const spin = Math.cos(t / 320);
      const sx = Math.abs(spin) < 0.22 ? (spin < 0 ? -0.22 : 0.22) : spin;
      ctx.translate(mx, railY - 54 - Math.sin(Math.min(1, mv * 1.12) * Math.PI) * 26);
      ctx.scale(sx, 1);
      const cg = ctx.createRadialGradient(-6, -8, 2, 0, 0, 34);
      cg.addColorStop(0, '#FFF6D8');
      cg.addColorStop(0.55, PALETTE.goldDisplay);
      cg.addColorStop(1, PALETTE.gold);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = rgba('#08201B', 0.6);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, Math.PI * 2);
      ctx.stroke();
      // the T mark on the coin
      ctx.strokeStyle = '#0B1E1A';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, -8); ctx.lineTo(10, -8);
      ctx.moveTo(0, -8); ctx.lineTo(0, 12);
      ctx.stroke();
      ctx.restore();
      // the value readout rides the disc
      if (mv < 0.82) {
        ctx.save();
        ctx.globalAlpha = 1 - mv;
        ctx.fillStyle = PALETTE.inkDeep;
        ctx.font = `700 64px ${FONT_DISPLAY}`;
        ctx.textAlign = 'center';
        const vtxt = `$${fmtCountUp(211, mv * 1.1, { decimals: 0 })}M`;
        const vx2 = Math.min(mx, x1 - 230);
        ctx.fillText(vtxt, vx2, railY - 150);
        ctx.restore();
        registerText('rail:value', vx2 - 170, railY - 190, 340, 74);
      }
    }
  }
  // the "BANKS CLOSED" stamp — the hook's proof, lands on beat 2 (moved)
  if (s.moved || t > 9000) {
    const sp = clamp01((t - (s.moved ? 400 : 9000)) / 560);
    if (sp > 0) {
      ctx.save();
      ctx.globalAlpha = sp * 0.96;
      const sw = 460, shh = 118;
      const sx = W * 0.665, sy = H * 0.155;
      ctx.translate(sx + sw / 2, sy + shh / 2);
      ctx.rotate(-0.035 + Math.sin(t / 800) * 0.008);
      ctx.translate(-(sx + sw / 2), -(sy + shh / 2));
      ctx.fillStyle = rgba('#0F2822', 0.94);
      roundRect(ctx, sx, sy, sw, shh, 14);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.down, 0.85);
      ctx.lineWidth = 3.5;
      roundRect(ctx, sx, sy, sw, shh, 14);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 44px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('BANKS: CLOSED', sx + sw / 2, sy + 38);
      ctx.fillStyle = PALETTE.goldDisplay;
      ctx.font = `700 36px ${FONT_UI}`;
      ctx.fillText('THE RAIL: OPEN', sx + sw / 2, sy + 84);
      ctx.restore();
      registerRect('rail:stamp', W * 0.665, H * 0.155, 460, 118);
      if (sp > 0.7 && sp < 0.85) {
        impactRing(ctx, sx + sw / 2, sy + shh / 2, t, (s.moved ? 400 : 9000) + 400, 120, 1.5, PALETTE.gold);
      }
    }
  }
  // the clock — top-right of the content column (the scene's title card)
  if (s.clock) {
    const cp = clamp01((t - 160) / 480);
    if (cp > 0) {
      ctx.save();
      ctx.globalAlpha = cp;
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 74px ${FONT_DISPLAY}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.clock, W * 0.13, H * 0.235);
      ctx.fillStyle = rgba(PALETTE.gold, 0.9);
      ctx.fillRect(W * 0.13, H * 0.275, 220, 7);
      ctx.restore();
      registerText('rail:clock', W * 0.13, H * 0.19, 420, 84);
    }
  }
  // the deck — a one-line gloss under the rail
  {
    const dp = clamp01((t - 1600) / 620);
    if (dp > 0) {
      ctx.save();
      ctx.globalAlpha = dp;
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.font = `600 ${LABEL_FLOOR}px ${FONT_UI}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('A tokenized share \u00b7 delivery vs payment \u00b7 no banking hours', W * 0.13, H * 0.635);
      ctx.restore();
      registerText('rail:gloss', W * 0.13, H * 0.60, 1000, 52);
    }
  }
  sideHost(g, W * 0.885, {
    gesture: 'present', seed: 17, rig: 1.45, faceDir: 'left', walk: true, groundY: H * 0.66,
    datum: { x: x1 - 150, y: railY - 90, w: 300, h: 180, hand: 'palm' },
  });
  registerHeroObject(g.s.sceneKey, 'saturday-rail', x1 - x0, 180, W, H);
}

// ── 02 · the tokenized-fund stack: four layers ───────────────────────────────

export function anatomyStackScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'neutral', true, !!s.deep);
  tokKicker(ctx, s.tease ? 'THE FAIR-WEATHER TEST' : 'WHAT A TOKENIZED FUND ACTUALLY IS', t);
  if (s.tease) {
    // the tease beat — one big statement + the stress-test clock
    ctx.save();
    ctx.fillStyle = PALETTE.inkDeep;
    ctx.font = `700 66px ${FONT_DISPLAY}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Works only when', W * 0.09, H * 0.30);
    ctx.fillText('everything is open?', W * 0.09, H * 0.30 + 84);
    ctx.fillStyle = PALETTE.down;
    ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
    ctx.fillText('THAT IS NOT A SYSTEM.', W * 0.09, H * 0.30 + 190);
    ctx.restore();
    registerText('stack:tease', W * 0.09, H * 0.24, 1060, 260);
    // the weekend clock face — the tease's hero object
    const cx = W * 0.755, cy = H * 0.40, r = 150;
    ctx.save();
    ctx.strokeStyle = rgba(PALETTE.gold, 0.7);
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 3;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r - 16), cy + Math.sin(a) * (r - 16));
      ctx.lineTo(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5));
      ctx.stroke();
    }
    // the hands — frozen on the weekend (the tease's thesis)
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(-2.2) * r * 0.5, cy + Math.sin(-2.2) * r * 0.5);
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(0.9) * r * 0.72, cy + Math.sin(0.9) * r * 0.72);
    ctx.stroke();
    ctx.fillStyle = PALETTE.goldDisplay;
    ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    registerRect('stack:clock', cx - r, cy - r, r * 2, r * 2);
    sideHost(g, W * 0.915, {
      gesture: 'think', seed: 21, rig: 1.42, faceDir: 'left', groundY: H * 0.66,
    });
    registerHeroObject(g.s.sceneKey, 'weekend-clock', r * 2, r * 2, W, H);
    return;
  }
  // the stack — four layers, drawn as a vertical cutaway
  const layers = [
    { name: 'THE FUND', sub: 'prospectus \u00b7 NAV \u00b7 custodian', tone: 'gold' },
    { name: 'TRANSFER AGENT', sub: 'the official register', tone: 'gold' },
    { name: 'THE CHAIN', sub: 'the mirrored ledger \u00b7 share = token', tone: 'up' },
    { name: 'YOUR WALLET', sub: 'the address that can move it', tone: 'up' },
  ];
  const bx = W * 0.12, bw = W * 0.50, bh = 104, gap = 14;
  const by0 = H * 0.205;
  layers.forEach((L, i) => {
    const lp = clamp01((t - 200 - i * 420) / 560);
    if (lp <= 0) return;
    const y = by0 + i * (bh + gap);
    ctx.save();
    ctx.globalAlpha = lp;
    ctx.translate(0, (1 - easeOutCubic(lp)) * 34);
    const tn = L.tone === 'up' ? PALETTE.up : PALETTE.goldDisplay;
    // the layer plate
    ctx.fillStyle = rgba('#0F2822', 0.92);
    roundRect(ctx, bx, y, bw, bh, 14);
    ctx.fill();
    ctx.strokeStyle = rgba(tn, 0.55);
    ctx.lineWidth = 2.5;
    roundRect(ctx, bx, y, bw, bh, 14);
    ctx.stroke();
    // the numeral
    ctx.fillStyle = rgba(tn, 0.9);
    ctx.font = `700 58px ${FONT_DISPLAY}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), bx + 28, y + bh / 2);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
    ctx.fillText(L.name, bx + 110, y + 44);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 34px ${FONT_UI}`;
    ctx.fillText(L.sub, bx + 110, y + 92);
    ctx.restore();
    registerRect(`stack:layer${i}`, bx, y, bw, bh);
    // the mirror connector between layer 3 and the chain
    if (i === 2 && s.walk) {
      const mp = clamp01((t - 200 - i * 420 - 300) / 400);
      if (mp > 0) {
        ctx.save();
        ctx.globalAlpha = mp;
        ctx.strokeStyle = rgba(PALETTE.upVivid, 0.7);
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(bx + bw + 14, y + bh / 2);
        ctx.lineTo(bx + bw + 220, y + bh / 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }
  });
  // the mirror note — a quiet line under the section title (the new piece
  // named where the stack shows it, never floating beside the host)
  {
    const mp = clamp01((t - 1750) / 620);
    if (mp > 0) {
      ctx.save();
      ctx.globalAlpha = mp;
      ctx.fillStyle = PALETTE.upVivid;
      ctx.font = `700 34px ${FONT_UI}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('THE NEW PIECE: THE REGISTER IS MIRRORED ONTO THE CHAIN', bx, by0 - 44);
      ctx.restore();
      registerText('stack:mirrorNote', bx - 6, by0 - 70, 980, 46);
    }
  }
  sideHost(g, W * 0.875, {
    gesture: 'present', seed: 23, rig: 1.42, faceDir: 'left', walk: !!s.walk, groundY: H * 0.66,
    datumList: layers.map((L, i) => ({ x: bx, y: by0 + i * (bh + gap), w: bw, h: bh, hand: 'palm' as const })),
  });
  registerHeroObject(g.s.sceneKey, 'fund-stack', bw, (bh + gap) * 4, W, H);
}

// ── 03 · the settlement race: T+1 vs atomic ──────────────────────────────────

export function settleRaceScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'up', true, false);
  tokKicker(ctx, 'T+1 \u2260 ATOMIC', t);

  // the two tracks — conventional above, tokenized below
  const x0 = W * 0.09, x1 = W * 0.66;
  const yA = H * 0.30, yB = H * 0.545;
  const tracks = [
    { y: yA, label: 'CONVENTIONAL', sub: 'trade \u2192 intermediaries \u2192 T+1', tone: PALETTE.down, done: 'NEXT BUSINESS DAY', spd: 0.30 },
    { y: yB, label: 'TOKENIZED', sub: 'token \u2194 payment, same transaction', tone: PALETTE.upVivid, done: 'SECONDS \u00b7 DvP', spd: 1.0 },
  ];
  tracks.forEach((T, ti) => {
    const tp = clamp01((t - 200 - ti * 300) / 600);
    if (tp <= 0) return;
    ctx.save();
    ctx.globalAlpha = tp;
    // the track's rail
    ctx.strokeStyle = rgba(PALETTE.ink, 0.4);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x0, T.y);
    ctx.lineTo(x1, T.y);
    ctx.stroke();
    // the label
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(T.label, x0, T.y - 54);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 34px ${FONT_UI}`;
    ctx.fillText(T.sub, x0, T.y - 14);
    // the runner — a value disc traveling the track (looping for the slow
    // one, one-shot for the fast one)
    const cycleT = T.spd >= 1 ? 1600 : 4600;
    const runT = ((t - 800) % cycleT + cycleT) % cycleT;
    const rr = Math.min(1, runT / (cycleT * 0.86));
    const rx = x0 + (x1 - x0) * rr;
    ctx.fillStyle = T.tone;
    ctx.beginPath();
    ctx.arc(rx, T.y, 15, 0, Math.PI * 2);
    ctx.fill();
    if (T.spd < 1) {
      // the slow track carries exposure — a ruby tail
      const tr = ctx.createLinearGradient(Math.max(x0, rx - 260), 0, rx, 0);
      tr.addColorStop(0, rgba(PALETTE.down, 0));
      tr.addColorStop(1, rgba(PALETTE.down, 0.5));
      ctx.strokeStyle = tr;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(Math.max(x0, rx - 260), T.y);
      ctx.lineTo(rx, T.y);
      ctx.stroke();
    }
    // the finish plate
    const doneP = T.spd >= 1 && runT > cycleT * 0.86 ? clamp01((runT - cycleT * 0.86) / 200) : 0;
    ctx.fillStyle = doneP > 0 ? T.tone : rgba(PALETTE.ink, 0.55);
    ctx.font = `700 40px ${FONT_UI}`;
    ctx.textAlign = 'right';
    ctx.fillText(doneP > 0 ? T.done : 'in transit\u2026', x1 + 210, T.y);
    ctx.restore();
    registerRect(`race:track${ti}`, x0, T.y - 70, x1 - x0 + 220, 140);
  });
  sideHost(g, W * 0.885, {
    gesture: 'present', seed: 29, rig: 1.45, faceDir: 'left', groundY: H * 0.66,
    datumList: tracks.map((T) => ({ x: x0, y: T.y - 70, w: x1 - x0 + 210, h: 140, hand: 'point' as const })),
  });
  registerHeroObject(g.s.sceneKey, 'settle-race', x1 - x0, 240, W, H);
}

// ── 04 · the whitelist gate: programmable compliance ─────────────────────────

export function whitelistGateScene(g: SceneCtx): void {
  const { ctx, W, H, t } = g;
  tokBg(g, 'up', true, false);
  tokKicker(ctx, 'COMPLIANCE, CARRIED BY THE SHARE ITSELF', t);

  // the gate — a whitelist arch that checks each passing share token
  const gx = W * 0.36, gy = H * 0.20, gw = 210, gh = H * 0.30;
  const gp = clamp01((t - 200) / 620);
  if (gp > 0) {
    ctx.save();
    ctx.globalAlpha = gp;
    // the arch
    ctx.strokeStyle = rgba(PALETTE.gold, 0.8);
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(gx, gy + gh);
    ctx.lineTo(gx, gy + gh * 0.28);
    ctx.arc(gx + gw / 2, gy + gh * 0.28, gw / 2, Math.PI, 0);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();
    // the scanner bar — breathes while the gate is live
    const scanY = gy + gh * 0.5 + Math.sin(t / 900) * gh * 0.14;
    const sg = ctx.createLinearGradient(gx, scanY - 16, gx, scanY + 16);
    sg.addColorStop(0, rgba(PALETTE.upVivid, 0));
    sg.addColorStop(0.5, rgba(PALETTE.upVivid, 0.45));
    sg.addColorStop(1, rgba(PALETTE.upVivid, 0));
    ctx.fillStyle = sg;
    ctx.fillRect(gx - 16, scanY - 16, gw + 32, 32);
    // the gate's label
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WHITELIST', gx + gw / 2, gy + gh + 44);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 34px ${FONT_UI}`;
    ctx.fillText('approved wallets only', gx + gw / 2, gy + gh + 88);
    ctx.restore();
    registerRect('gate:arch', gx - 20, gy - 20, gw + 40, gh + 130);
  }
  // the shares approaching — two pass (whitelisted, jade), one bounces (ruby)
  const shares = [
    { delay: 800, pass: true, x0: W * 0.06 },
    { delay: 1500, pass: true, x0: W * 0.02 },
    { delay: 2600, pass: false, x0: W * 0.10 },
  ];
  shares.forEach((SH, i) => {
    const sp = clamp01((t - SH.delay) / 2100);
    if (sp <= 0) return;
    ctx.save();
    const dir = SH.pass ? 1 : -1;
    const travel = SH.pass
      ? (gx - 60 - SH.x0) + sp * (W * 0.62 - (gx - 60 - SH.x0))
      : (gx - 40 - SH.x0) - sp * 180;
    const bounce = !SH.pass ? Math.max(0, sp - 0.52) * 340 : 0;
    const sx = SH.x0 + travel + (bounce * dir);
    const sy = gy + gh * (0.24 + i * 0.16) - (SH.pass ? 0 : Math.sin(Math.min(1, (sp - 0.52) * 4) * Math.PI) * 60);
    ctx.globalAlpha = sp > 0.9 && !SH.pass ? Math.max(0, 1 - (sp - 0.9) * 8) : 1;
    // the share token — a small plate with the T mark
    ctx.fillStyle = SH.pass ? rgba(PALETTE.up, 0.95) : rgba(PALETTE.down, 0.95);
    roundRect(ctx, sx - 34, sy - 24, 68, 48, 10);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.inkDeep, 0.75);
    ctx.lineWidth = 2.5;
    roundRect(ctx, sx - 34, sy - 24, 68, 48, 10);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 13); ctx.lineTo(sx, sy + 14);
    ctx.moveTo(sx - 10, sy - 13); ctx.lineTo(sx + 10, sy - 13);
    ctx.stroke();
    ctx.restore();
    // the verdict chips
    if (SH.pass && sp > 0.55) {
      ctx.save();
      ctx.globalAlpha = clamp01((sp - 0.55) / 0.2);
      ctx.fillStyle = PALETTE.upVivid;
      ctx.font = `700 36px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.fillText('PASS', gx + gw / 2, sy - 40);
      ctx.restore();
    } else if (!SH.pass && sp > 0.5) {
      ctx.save();
      ctx.globalAlpha = clamp01((sp - 0.5) / 0.2);
      ctx.fillStyle = PALETTE.downVivid;
      ctx.font = `700 36px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.fillText('REVERT', gx + gw / 2, sy - 40);
      if (sp > 0.55 && sp < 0.68) impactRing(ctx, gx - 20, sy, t, SH.delay + 1100, 70, 1.3, PALETTE.down);
      ctx.restore();
    }
  });
  // the takeaway chip
  qChip(ctx, 'COMPLIANCE \u2260 A MEMO. IT IS CODE.', W * 0.30, 650, { tone: 'gold', align: 'center', maxW: 1100, land: { t0: 3400, t } });
  sideHost(g, W * 0.86, {
    gesture: 'present', seed: 31, rig: 1.42, faceDir: 'left', groundY: H * 0.66,
    datum: { x: gx, y: gy, w: gw, h: gh + 120, hand: 'point' },
  });
  registerHeroObject(g.s.sceneKey, 'whitelist-gate', gw, gh, W, H);
}

// ── 05 · register vs ledger: the mirror rule ─────────────────────────────────

export function registerVsLedgerScene(g: SceneCtx): void {
  const { ctx, W, H, t } = g;
  tokBg(g, 'gold', true, true);
  tokKicker(ctx, 'THE CHAIN IS NOT THE OFFICIAL RECORD', t);

  // the two books — the register (left, brass) and the ledger (right, jade)
  const bw = W * 0.30, bh = H * 0.30;
  const y0 = H * 0.225;
  const books = [
    { x: W * 0.085, label: 'THE REGISTER', sub: 'the transfer agent\u2019s books', tone: 'gold', legal: 'OFFICIAL' },
    { x: W * 0.575, label: 'THE LEDGER', sub: 'the chain\u2019s mirror', tone: 'up', legal: 'MIRROR' },
  ];
  books.forEach((B, bi) => {
    const bp = clamp01((t - 240 - bi * 260) / 560);
    if (bp <= 0) return;
    ctx.save();
    ctx.globalAlpha = bp;
    ctx.fillStyle = rgba('#0F2822', 0.94);
    roundRect(ctx, B.x, y0, bw, bh, 16);
    ctx.fill();
    ctx.strokeStyle = rgba(B.tone === 'gold' ? PALETTE.goldDisplay : PALETTE.upVivid, 0.65);
    ctx.lineWidth = 3;
    roundRect(ctx, B.x, y0, bw, bh, 16);
    ctx.stroke();
    // the spine label
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(B.label, B.x + 30, y0 + 46);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 34px ${FONT_UI}`;
    ctx.fillText(B.sub, B.x + 30, y0 + 92);
    // the ruling lines — ruled entries (the register) / hashed rows (the ledger)
    ctx.strokeStyle = rgba(B.tone === 'gold' ? PALETTE.gold : PALETTE.upVivid, 0.45);
    ctx.lineWidth = 2.5;
    for (let r = 0; r < 5; r++) {
      const ry = y0 + 136 + r * 52;
      ctx.beginPath();
      ctx.moveTo(B.x + 30, ry);
      ctx.lineTo(B.x + bw - 30, ry);
      ctx.stroke();
      if (B.tone !== 'gold') {
        ctx.fillStyle = rgba(PALETTE.inkSoft, 0.5);
        for (let c = 0; c < 8; c++) {
          ctx.fillRect(B.x + 34 + c * 30 + (r * 13 % 9), ry - 3, 7, 6);
        }
      } else {
        ctx.fillStyle = rgba(PALETTE.inkSoft, 0.45);
        ctx.fillRect(B.x + 40, ry - 10, 120 + (r * 40) % 140, 8);
      }
    }
    // the legal stamp
    ctx.strokeStyle = rgba(B.tone === 'gold' ? PALETTE.goldDisplay : PALETTE.inkSoft, 0.8);
    ctx.lineWidth = 3;
    ctx.save();
    ctx.translate(B.x + bw - 92, y0 + bh - 44);
    ctx.rotate(-0.06);
    ctx.beginPath();
    ctx.arc(0, 0, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = B.tone === 'gold' ? PALETTE.goldDisplay : PALETTE.inkSoft;
    ctx.font = `700 30px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(B.legal, 0, 0);
    ctx.restore();
    ctx.restore();
    registerRect(`rvl:book${bi}`, B.x, y0, bw, bh);
  });
  // the mirror arrows — ledger points AT register, register does not care
  {
    const mp = clamp01((t - 1100) / 700);
    if (mp > 0) {
      const ay = y0 + bh / 2;
      ctx.save();
      ctx.globalAlpha = mp;
      // the mirror line
      ctx.strokeStyle = rgba(PALETTE.upVivid, 0.7);
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 9]);
      ctx.beginPath();
      ctx.moveTo(W * 0.575 - 16, ay - 60);
      ctx.lineTo(W * 0.085 + bw + 16, ay - 60);
      ctx.stroke();
      ctx.setLineDash([]);
      // the arrowhead points at the register
      ctx.fillStyle = rgba(PALETTE.upVivid, 0.9);
      ctx.beginPath();
      ctx.moveTo(W * 0.085 + bw + 24, ay - 60);
      ctx.lineTo(W * 0.085 + bw + 48, ay - 70);
      ctx.lineTo(W * 0.085 + bw + 48, ay - 50);
      ctx.closePath();
      ctx.fill();
      // the rule chip
      qChip(ctx, 'DISAGREE? THE REGISTER WINS.', W * 0.26, 592, { tone: 'gold', align: 'center', maxW: 700, land: { t0: 1700, t } });
      ctx.restore();
    }
  }
  sideHost(g, W * 0.475, {
    gesture: 'present', seed: 37, rig: 1.40, faceDir: 'left', walk: true, groundY: H * 0.72,
    datumList: books.map((B) => ({ x: B.x, y: y0, w: bw, h: bh, hand: 'palm' as const })),
  });
  registerHeroObject(g.s.sceneKey, 'register-ledger', bw, bh, W, H);
}
