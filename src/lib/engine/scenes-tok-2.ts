/**
 * TOK — THE TOKENIZED-FUNDS SCENES, part two.
 * The money chapter and the risk ledger: the BUIDL anatomy, the Kinexys
 * flow, the collateral pledge, and the four failure modes — the oracle,
 * the bridge, the keys, the upgrade key — plus the redemption gate.
 */

import { SceneCtx } from './scene-context';
import { clamp01, easeOutCubic, easeInOutSine } from './easing';
import {
  PALETTE, rgba,
  roundRect, FONT_DISPLAY, FONT_UI,
  LABEL_FLOOR,
} from './theme';
import { impactRing } from './effects';
import { registerRect, registerText } from './collision';
import { registerHeroObject } from './composition';
import { sourceTag } from './charts';
import { tokBg, sideHost, qChip, tokKicker } from './scenes-tok-core';

// ── 06 · the BUIDL anatomy card ──────────────────────────────────────────────

export function buidlAnatomyScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'up', true, false);
  tokKicker(ctx, 'BLACKROCK BUIDL \u00b7 THE CASE STUDY', t);

  // the fund card — the film's "one dollar" hero plate
  const px = W * 0.085, py = H * 0.20, pw = W * 0.34, ph = H * 0.42;
  const pp = clamp01((t - 200) / 620);
  if (pp > 0) {
    ctx.save();
    ctx.globalAlpha = pp;
    ctx.fillStyle = rgba('#0F2822', 0.94);
    roundRect(ctx, px, py, pw, ph, 18);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.goldDisplay, 0.6);
    ctx.lineWidth = 3;
    roundRect(ctx, px, py, pw, ph, 18);
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('BLACKROCK BUIDL', px + 34, py + 52);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 34px ${FONT_UI}`;
    ctx.fillText('USD Institutional Digital Liquidity Fund', px + 34, py + 96);
    // the $1.00 hero numeral
    ctx.fillStyle = PALETTE.goldDisplay;
    ctx.font = `700 120px ${FONT_DISPLAY}`;
    ctx.fillText('$1.00', px + 34, py + 210);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 36px ${FONT_UI}`;
    ctx.fillText('steady token NAV \u00b7 yield in new tokens', px + 34, py + 286);
    ctx.restore();
    registerRect('buidl:card', px, py, pw, ph);
  }
  // the four mechanics — chips around the card, in narration order
  const mech = [
    { label: 'NAV STEADY AT $1.00', tone: 'gold' },
    { label: 'YIELD DAILY \u00b7 PAID MONTHLY', tone: 'up' },
    { label: 'TRANSFERS: WHITELIST ONLY', tone: 'gold' },
    { label: 'WRAPPED: USABLE AS COLLATERAL', tone: 'up' },
  ];
  const mx = px + pw + 60, my0 = py + 8;
  mech.forEach((M, i) => {
    const mp = clamp01((t - 800 - i * 460) / 560);
    if (mp <= 0) return;
    qChip(ctx, M.label, mx, my0 + i * 116, { tone: M.tone, maxW: W * 0.42, land: { t0: 800 + i * 460, t } });
  });
  // the mint flow — new tokens paying the holder monthly
  {
    const fp = clamp01((t - 2800) / 900);
    if (fp > 0) {
      const fy = py + ph + 34;
      ctx.save();
      ctx.globalAlpha = fp;
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.font = `600 36px ${FONT_UI}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('monthly dividend \u2192 minted to the holder', px + 34, fy);
      ctx.restore();
      registerText('buidl:mint', px + 28, fy - 26, 780, 52);
    }
  }
  if (s.source) sourceTag(ctx, W, s.source, 1010);
  sideHost(g, W * 0.885, {
    gesture: 'present', seed: 41, rig: 1.45, faceDir: 'left', groundY: H * 0.66,
    datumList: mech.map((M, i) => ({ x: mx - 10, y: my0 + i * 116, w: W * 0.40, h: 58, hand: 'palm' as const })),
  });
  registerHeroObject(g.s.sceneKey, 'buidl-card', pw, ph, W, H);
}

// ── 07 · the Kinexys flow: programmable settlement ───────────────────────────

export function kinexysFlowScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'up', true, false);
  tokKicker(ctx, 'JPMORGAN KINEXYS \u00b7 PROGRAMMABLE PAYMENTS', t);

  // the flow diagram — subscription and payment legs landing together
  const y0 = H * 0.30;
  const lx = W * 0.13, mx = W * 0.47, rx = W * 0.70;
  const nodes = [
    { x: lx, label: 'SUBSCRIBER', tone: 'gold' },
    { x: mx, label: 'FUND', tone: 'up' },
    { x: rx + 190, label: 'BANK RAIL', tone: 'gold' },
  ];
  nodes.forEach((N, i) => {
    const np = clamp01((t - 220 - i * 260) / 520);
    if (np <= 0) return;
    ctx.save();
    ctx.globalAlpha = np;
    const nw = 250, nh = 120;
    const nx = N.x - nw / 2, ny = y0 - nh / 2;
    ctx.fillStyle = rgba('#0F2822', 0.94);
    roundRect(ctx, nx, ny, nw, nh, 14);
    ctx.fill();
    ctx.strokeStyle = rgba(N.tone === 'gold' ? PALETTE.goldDisplay : PALETTE.upVivid, 0.65);
    ctx.lineWidth = 3;
    roundRect(ctx, nx, ny, nw, nh, 14);
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 40px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(N.label, nx + nw / 2, ny + nh / 2);
    ctx.restore();
    registerRect(`kinexys:node${i}`, nx, ny, nw, nh);
  });
  // the two legs converging on the fund
  const legs = [
    { from: lx + 130, tone: PALETTE.goldDisplay, delay: 900, label: 'payment leg' },
    { from: rx + 60, tone: PALETTE.upVivid, delay: 1150, label: 'share leg' },
  ];
  legs.forEach((L, i) => {
    const lp = clamp01((t - L.delay) / 900);
    if (lp <= 0) return;
    ctx.save();
    ctx.globalAlpha = lp;
    ctx.strokeStyle = rgba(L.tone, 0.8);
    ctx.lineWidth = 5;
    const mid = L.from + (mx - 130 - L.from) * easeInOutSine(lp);
    ctx.beginPath();
    ctx.moveTo(L.from, y0);
    ctx.lineTo(mid, y0);
    ctx.stroke();
    ctx.restore();
    if (lp > 0.85) {
      ctx.save();
      ctx.globalAlpha = clamp01((lp - 0.85) / 0.15);
      ctx.fillStyle = L.tone;
      ctx.font = `700 34px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(L.label.toUpperCase(), (L.from + mx - 130) / 2, y0 + 44);
      ctx.restore();
    }
  });
  // the T+0 stamp
  {
    const sp = clamp01((t - 2300) / 560);
    if (sp > 0) {
      ctx.save();
      ctx.globalAlpha = sp;
      const sw = 330, shh = 96;
      const sx = W * 0.32, sy = H * 0.565;
      ctx.translate(sx + sw / 2, sy + shh / 2);
      ctx.rotate(-0.03);
      ctx.translate(-(sx + sw / 2), -(sy + shh / 2));
      ctx.fillStyle = rgba('#0F2822', 0.95);
      roundRect(ctx, sx, sy, sw, shh, 12);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.upVivid, 0.8);
      ctx.lineWidth = 3;
      roundRect(ctx, sx, sy, sw, shh, 12);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 44px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('T+0 \u00b7 INTRADAY', sx + sw / 2, sy + shh / 2);
      ctx.restore();
      registerRect('kinexys:stamp', sx, sy, sw, shh);
      if (sp > 0.7 && sp < 0.85) impactRing(ctx, sx + sw / 2, sy + shh / 2, t, 2300 + 420, 130, 1.4, PALETTE.upVivid);
    }
  }
  if (s.source) sourceTag(ctx, W, s.source, 1010);
  sideHost(g, W * 0.145, {
    gesture: 'present', seed: 43, rig: 1.42, faceDir: 'right', walk: true, groundY: H * 0.72,
    datumList: nodes.map((N) => ({ x: N.x - 125, y: y0 - 60, w: 250, h: 120, hand: 'palm' as const })),
  });
  registerHeroObject(g.s.sceneKey, 'kinexys-flow', rx - lx, 220, W, H);
}

// ── 08 · the collateral pledge: margin that moves in minutes ─────────────────

export function collateralPledgeScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'gold', true, true);
  tokKicker(ctx, 'DTCC PILOT \u00b7 MAY 2025', t);

  // the margin clock — minutes vs days
  const cy = H * 0.44;
  const x0 = W * 0.12, x1 = W * 0.60;
  // the slow track — days of posting
  {
    const dp = clamp01((t - 240) / 700);
    if (dp > 0) {
      ctx.save();
      ctx.globalAlpha = dp;
      ctx.strokeStyle = rgba(PALETTE.down, 0.75);
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x0, cy - 70);
      ctx.lineTo(x0 + (x1 - x0) * 0.86 * easeOutCubic(Math.min(1, dp * 1.4)), cy - 70);
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('CONVENTIONAL MARGIN', x0, cy - 122);
      ctx.fillStyle = PALETTE.downVivid;
      ctx.font = `700 40px ${FONT_UI}`;
      ctx.fillText('DAYS \u00b7 in transit', x1 + 60, cy - 70);
      ctx.restore();
      registerRect('pledge:slow', x0, cy - 160, x1 - x0 + 260, 120);
    }
  }
  // the fast track — tokenized MMF shares posted as margin
  {
    const fp = clamp01((t - 900) / 700);
    if (fp > 0) {
      ctx.save();
      ctx.globalAlpha = fp;
      ctx.strokeStyle = rgba(PALETTE.upVivid, 0.85);
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x0, cy + 70);
      ctx.lineTo(x0 + (x1 - x0) * easeOutCubic(Math.min(1, fp * 1.6)), cy + 70);
      ctx.stroke();
      // the share token riding the fast track
      const tx = x0 + (x1 - x0) * easeOutCubic(Math.min(1, fp * 1.6));
      ctx.fillStyle = PALETTE.upVivid;
      roundRect(ctx, tx - 30, cy + 44, 60, 52, 10);
      ctx.fill();
      ctx.strokeStyle = rgba('#0F2822', 0.8);
      ctx.lineWidth = 3;
      roundRect(ctx, tx - 30, cy + 44, 60, 52, 10);
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `700 ${LABEL_FLOOR}px ${FONT_UI}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('TOKENIZED MMF SHARES', x0, cy + 12);
      ctx.fillStyle = PALETTE.upVivid;
      ctx.font = `700 40px ${FONT_UI}`;
      ctx.fillText('MINUTES \u00b7 posted', x1 + 60, cy + 70);
      ctx.restore();
      registerRect('pledge:fast', x0, cy, x1 - x0 + 260, 120);
    }
  }
  // the thesis plate
  {
    const tp = clamp01((t - 1800) / 620);
    if (tp > 0) {
      ctx.save();
      ctx.globalAlpha = tp;
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 56px ${FONT_DISPLAY}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Collateral that posts in minutes', W * 0.115, H * 0.615);
      ctx.fillText('can be posted again the same day.', W * 0.115, H * 0.615 + 66);
      ctx.restore();
      registerText('pledge:thesis', W * 0.115 - 8, H * 0.615 - 42, 830, 130);
    }
  }
  if (s.source) sourceTag(ctx, W, s.source, 1010);
  sideHost(g, W * 0.86, {
    gesture: 'present', seed: 47, rig: 1.42, faceDir: 'left', groundY: H * 0.70,
    datumList: [
      { x: x0, y: cy - 160, w: x1 - x0, h: 120, hand: 'point' as const },
      { x: x0, y: cy, w: x1 - x0, h: 120, hand: 'palm' as const },
    ],
  });
  registerHeroObject(g.s.sceneKey, 'collateral-pledge', x1 - x0, 220, W, H);
}

// ── 09 · the oracle: the price feed dependency ───────────────────────────────

export function oracleTapScene(g: SceneCtx): void {
  const { ctx, W, H, t } = g;
  tokBg(g, 'down', true, true);
  tokKicker(ctx, 'RISK ONE \u00b7 THE PRICE FEED', t);

  // the oracle mast — a tall feed tower with a NAV beam
  const ox = W * 0.26, oy = H * 0.24, ow = 190, oh = H * 0.42;
  const op = clamp01((t - 200) / 620);
  if (op > 0) {
    ctx.save();
    ctx.globalAlpha = op;
    // the tower
    ctx.fillStyle = rgba('#0F2822', 0.94);
    roundRect(ctx, ox, oy, ow, oh, 14);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.goldDisplay, 0.6);
    ctx.lineWidth = 3;
    roundRect(ctx, ox, oy, ow, oh, 14);
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 44px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ORACLE', ox + ow / 2, oy + 46);
    // the NAV price riding the tower — $1.00 while healthy
    ctx.fillStyle = PALETTE.goldDisplay;
    ctx.font = `700 76px ${FONT_DISPLAY}`;
    ctx.fillText('$1.00', ox + ow / 2, oy + 130);
    // the feed status lamp
    const lampA = 0.5 + 0.5 * Math.sin(t / 1100);
    ctx.fillStyle = rgba(PALETTE.upVivid, 0.4 + 0.5 * lampA);
    ctx.beginPath();
    ctx.arc(ox + ow / 2, oy + 200, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 34px ${FONT_UI}`;
    ctx.fillText('feed: live', ox + ow / 2, oy + 240);
    ctx.restore();
    registerRect('oracle:tower', ox, oy, ow, oh);
  }
  // the fund plate downstream — priced off the beam
  const fx = W * 0.62, fy = H * 0.30, fw = 330, fh = 150;
  {
    const fp = clamp01((t - 900) / 560);
    if (fp > 0) {
      ctx.save();
      ctx.globalAlpha = fp;
      ctx.fillStyle = rgba('#0F2822', 0.94);
      roundRect(ctx, fx, fy, fw, fh, 14);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.upVivid, 0.6);
      ctx.lineWidth = 3;
      roundRect(ctx, fx, fy, fw, fh, 14);
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `700 44px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('EVERY SHARE', fx + fw / 2, fy + 44);
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.font = `600 36px ${FONT_UI}`;
      ctx.fillText('prices off this feed', fx + fw / 2, fy + 98);
      ctx.restore();
      registerRect('oracle:fund', fx, fy, fw, fh);
      // the beam
      const bp = clamp01((t - 1050) / 500);
      if (bp > 0) {
        ctx.save();
        ctx.globalAlpha = bp;
        const bg = ctx.createLinearGradient(ox + ow, oy + 130, fx, fy + 70);
        bg.addColorStop(0, rgba(PALETTE.goldDisplay, 0.55));
        bg.addColorStop(1, rgba(PALETTE.goldDisplay, 0.10));
        ctx.strokeStyle = bg;
        ctx.lineWidth = 8;
        ctx.setLineDash([16, 10]);
        ctx.beginPath();
        ctx.moveTo(ox + ow + 8, oy + 130);
        ctx.lineTo(fx - 8, fy + 70);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }
  }
  // the stale-feed warning — the broken clock (the beat's payoff)
  {
    const sp = clamp01((t - 2100) / 700);
    if (sp > 0) {
      ctx.save();
      ctx.globalAlpha = sp;
      const sw = 430, shh = 130;
      const sx = W * 0.575, sy = H * 0.545;
      ctx.fillStyle = rgba('#0F2822', 0.95);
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
      ctx.fillText('IF THE FEED STALLS\u2026', sx + sw / 2, sy + 42);
      ctx.fillStyle = PALETTE.downVivid;
      ctx.font = `700 38px ${FONT_UI}`;
      ctx.fillText('the ledger cannot tell a quiet market', sx + sw / 2, sy + 96);
      ctx.restore();
      registerText('oracle:warn', sx, sy, sw, shh);
      if (sp > 0.7 && sp < 0.85) impactRing(ctx, sx + sw / 2, sy + shh / 2, t, 2100 + 520, 140, 1.5, PALETTE.down);
    }
  }
  sideHost(g, W * 0.14, {
    gesture: 'pointR', seed: 53, rig: 1.42, faceDir: 'right', walk: true, groundY: H * 0.70,
    datum: { x: ox, y: oy, w: ow, h: oh, hand: 'point' },
  });
  registerHeroObject(g.s.sceneKey, 'oracle-tower', ow, oh, W, H);
}

// ── 10 · the bridge: the hop the prospectus does not mention ─────────────────

export function bridgeGapScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'down', true, true);
  tokKicker(ctx, 'RISK TWO \u00b7 THE BRIDGE', t);

  // two chain islands and the rope between them
  const iy1 = W * 0.14, iy2 = W * 0.64, iy = H * 0.28, iw = 360, ih = 190;
  const islands = [
    { x: iy1, label: 'CHAIN A', tone: 'up' },
    { x: iy2, label: 'CHAIN B', tone: 'up' },
  ];
  islands.forEach((I, i) => {
    const ip = clamp01((t - 220 - i * 260) / 560);
    if (ip <= 0) return;
    ctx.save();
    ctx.globalAlpha = ip;
    ctx.fillStyle = rgba('#0F2822', 0.94);
    roundRect(ctx, I.x, iy, iw, ih, 16);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.upVivid, 0.6);
    ctx.lineWidth = 3;
    roundRect(ctx, I.x, iy, iw, ih, 16);
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 48px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(I.label, I.x + iw / 2, iy + 54);
    // the held value — a coin stack on each island
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = c % 2 === 0 ? PALETTE.goldDisplay : PALETTE.gold;
      ctx.beginPath();
      ctx.ellipse(I.x + 90 + c * 42, iy + 128, 20, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    registerRect(`bridge:isle${i}`, I.x, iy, iw, ih);
  });
  // the bridge rope — an intermediary the prospectus does not mention
  {
    const bp = clamp01((t - 1000) / 700);
    if (bp > 0) {
      ctx.save();
      ctx.globalAlpha = bp;
      const by = iy + 44;
      const sag = Math.sin(t / 1600) * 6;
      ctx.strokeStyle = rgba(PALETTE.down, 0.8);
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(iy1 + iw + 6, by);
      ctx.quadraticCurveTo((iy1 + iw + iy2) / 2, by + 46 + sag, iy2 - 6, by);
      ctx.stroke();
      // the toll booth — the intermediary
      const bx = (iy1 + iw + iy2) / 2 - 60;
      ctx.fillStyle = rgba('#0F2822', 0.95);
      roundRect(ctx, bx, by + 12, 120, 78, 10);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.down, 0.85);
      ctx.lineWidth = 3;
      roundRect(ctx, bx, by + 12, 120, 78, 10);
      ctx.stroke();
      ctx.fillStyle = PALETTE.downVivid;
      ctx.font = `700 34px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('BRIDGE', bx + 60, by + 51);
      ctx.restore();
      registerRect('bridge:booth', bx, by + 12, 120, 78);
    }
  }
  // the exploit plate — the case file number
  {
    const ep = clamp01((t - 1900) / 700);
    if (ep > 0) {
      ctx.save();
      ctx.globalAlpha = ep;
      const sw = 480, shh = 120;
      const sx = W * 0.22, sy = H * 0.555;
      ctx.fillStyle = rgba('#0F2822', 0.95);
      roundRect(ctx, sx, sy, sw, shh, 14);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.down, 0.8);
      ctx.lineWidth = 3.5;
      roundRect(ctx, sx, sy, sw, shh, 14);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 46px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('MULTICHAIN \u00b7 JULY 2023', sx + sw / 2, sy + 42);
      ctx.fillStyle = PALETTE.downVivid;
      ctx.font = `700 40px ${FONT_UI}`;
      ctx.fillText('\u2248$115M drained across its routes', sx + sw / 2, sy + 90);
      ctx.restore();
      registerRect('bridge:case', sx, sy, sw, shh);
    }
  }
  if (s.source) sourceTag(ctx, W, s.source, 1010);
  sideHost(g, W * 0.115, {
    gesture: 'present', seed: 59, rig: 1.42, faceDir: 'right', groundY: H * 0.72,
    datum: { x: iy2, y: iy, w: iw, h: ih, hand: 'point' },
  });
  registerHeroObject(g.s.sceneKey, 'bridge-gap', iy2 - iy1, ih, W, H);
}

// ── 11 · the keys: whoever signs, owns ───────────────────────────────────────

export function keyCustodyScene(g: SceneCtx): void {
  const { ctx, W, H, t } = g;
  tokBg(g, 'down', true, true);
  tokKicker(ctx, 'RISK THREE \u00b7 THE KEYS', t);

  // the three custody tiers — hot, cold, multi-sig
  const tiers = [
    { name: 'HOT', sub: 'fast \u00b7 online \u00b7 leak-prone', tone: 'down' },
    { name: 'COLD', sub: 'safe \u00b7 slow \u00b7 offline', tone: 'up' },
    { name: 'MULTI-SIG', sub: 'm-of-n approvals \u00b7 no single point', tone: 'gold' },
  ];
  const bw = W * 0.24, bh = 250, gap = 40;
  const x0 = W * 0.09;
  tiers.forEach((T, i) => {
    const tp = clamp01((t - 240 - i * 420) / 560);
    if (tp <= 0) return;
    const x = x0 + i * (bw + gap);
    const y = H * 0.22;
    ctx.save();
    ctx.globalAlpha = tp;
    ctx.translate(0, (1 - easeOutCubic(tp)) * 30);
    const tn = T.tone === 'down' ? PALETTE.down : T.tone === 'up' ? PALETTE.up : PALETTE.goldDisplay;
    ctx.fillStyle = rgba('#0F2822', 0.94);
    roundRect(ctx, x, y, bw, bh, 16);
    ctx.fill();
    ctx.strokeStyle = rgba(tn, 0.7);
    ctx.lineWidth = 3;
    roundRect(ctx, x, y, bw, bh, 16);
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 56px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(T.name, x + bw / 2, y + 62);
    // the key glyph — a key whose teeth encode the tier
    ctx.strokeStyle = rgba(tn, 0.9);
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    const kx = x + bw / 2 - 44, ky = y + 130;
    ctx.beginPath();
    ctx.arc(kx, ky, 16, 0, Math.PI * 2);
    ctx.moveTo(kx + 15, ky + 12);
    ctx.lineTo(kx + 74, ky + 12);
    ctx.moveTo(kx + 58, ky + 12);
    ctx.lineTo(kx + 58, ky + 24);
    ctx.moveTo(kx + 74, ky + 12);
    ctx.lineTo(kx + 74, ky + 26);
    ctx.stroke();
    if (i === 2) {
      // the m-of-n dots
      for (let d = 0; d < 3; d++) {
        ctx.fillStyle = rgba(tn, 0.9);
        ctx.beginPath();
        ctx.arc(x + bw / 2 - 22 + d * 22, y + 196, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 34px ${FONT_UI}`;
    ctx.fillText(T.sub, x + bw / 2, y + bh - 34);
    ctx.restore();
    registerRect(`keys:tier${i}`, x, y, bw, bh);
  });
  // the frozen-position plate — the beat's payoff
  {
    const fp = clamp01((t - 2000) / 700);
    if (fp > 0) {
      ctx.save();
      ctx.globalAlpha = fp;
      const sw = 560, shh = 96;
      const sx = W * 0.26, sy = H * 0.585;
      ctx.fillStyle = rgba('#0F2822', 0.95);
      roundRect(ctx, sx, sy, sw, shh, 12);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.down, 0.8);
      ctx.lineWidth = 3;
      roundRect(ctx, sx, sy, sw, shh, 12);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 44px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('A LOST SIGNER IS A FROZEN POSITION.', sx + sw / 2, sy + shh / 2);
      ctx.restore();
      registerRect('keys:frozen', sx, sy, sw, shh);
    }
  }
  sideHost(g, W * 0.90, {
    gesture: 'present', seed: 61, rig: 1.42, faceDir: 'left', groundY: H * 0.72,
  });
  registerHeroObject(g.s.sceneKey, 'key-tiers', bw * 3 + gap * 2, bh, W, H);
}

// ── 12 · the upgrade key: the Parity case file ───────────────────────────────

export function upgradeKeyScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'down', true, true);
  tokKicker(ctx, 'RISK FOUR \u00b7 THE UPGRADE KEY', t);

  // the case folder — the film's dossier staging
  const fx = W * 0.085, fy = H * 0.21, fw = W * 0.44, fh = H * 0.46;
  const fp = clamp01((t - 220) / 620);
  if (fp > 0) {
    ctx.save();
    ctx.globalAlpha = fp;
    // the folder back
    ctx.fillStyle = rgba('#0F2822', 0.96);
    roundRect(ctx, fx, fy, fw, fh, 18);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.goldDisplay, 0.5);
    ctx.lineWidth = 3;
    roundRect(ctx, fx, fy, fw, fh, 18);
    ctx.stroke();
    // the tab
    ctx.fillStyle = rgba(PALETTE.down, 0.85);
    roundRect(ctx, fx, fy - 26, 300, 44, 8);
    ctx.fill();
    ctx.fillStyle = '#0B1E1A';
    ctx.font = `700 34px ${FONT_UI}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('CASE FILE \u00b7 NOV 2017', fx + 24, fy - 4);
    // the header
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 54px ${FONT_DISPLAY}`;
    ctx.fillText('Parity multisig freeze', fx + 34, fy + 66);
    // the ruling lines — the dossier's record rows
    ctx.strokeStyle = rgba(PALETTE.inkSoft, 0.35);
    ctx.lineWidth = 2.5;
    const rows = [
      'wallet library upgraded without a fallback',
      'the library contract was deleted',
      '\u2248$150M froze inside the contract',
    ];
    rows.forEach((r, i) => {
      const ry = fy + 140 + i * 76;
      ctx.beginPath();
      ctx.moveTo(fx + 34, ry + 16);
      ctx.lineTo(fx + fw - 34, ry + 16);
      ctx.stroke();
      ctx.fillStyle = i === 2 ? PALETTE.downVivid : PALETTE.inkSoft;
      ctx.font = `600 36px ${FONT_UI}`;
      ctx.fillText(r, fx + 34, ry - 8);
      if (i === 2) {
        // the FROZEN stamp
        ctx.save();
        ctx.translate(fx + fw - 160, ry - 8);
        ctx.rotate(0.08);
        ctx.strokeStyle = rgba(PALETTE.down, 0.9);
        ctx.lineWidth = 3.5;
        roundRect(ctx, -86, -30, 172, 60, 8);
        ctx.stroke();
        ctx.fillStyle = rgba(PALETTE.down, 0.95);
        ctx.font = `700 34px ${FONT_UI}`;
        ctx.textAlign = 'center';
        ctx.fillText('FROZEN', 0, 0);
        ctx.restore();
      }
    });
    ctx.restore();
    registerRect('upgrade:folder', fx, fy - 26, fw, fh + 26);
    if (fp > 0.8) impactRing(ctx, fx + fw - 160, fy + 140 + 2 * 76 - 8, t, 2200, 120, 1.4, PALETTE.down);
  }
  // the lesson plate
  {
    const lp = clamp01((t - 2600) / 700);
    if (lp > 0) {
      ctx.save();
      ctx.globalAlpha = lp;
      const lw = 640, lh = 170;
      const lx = W * 0.52, ly = H * 0.26;
      ctx.fillStyle = rgba('#0F2822', 0.95);
      roundRect(ctx, lx, ly, lw, lh, 16);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.down, 0.7);
      ctx.lineWidth = 3;
      roundRect(ctx, lx, ly, lw, lh, 16);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 46px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('EVERY CONTRACT HAS', lx + lw / 2, ly + 48);
      ctx.fillText('AN OWNER WHO CAN', lx + lw / 2, ly + 96);
      ctx.fillStyle = PALETTE.downVivid;
      ctx.fillText('CHANGE IT.', lx + lw / 2, ly + 144);
      ctx.restore();
      registerText('upgrade:lesson', lx, ly, lw, lh);
    }
  }
  if (s.source) sourceTag(ctx, W, s.source, 1010);
  sideHost(g, W * 0.90, {
    gesture: 'think', seed: 67, rig: 1.42, faceDir: 'left', groundY: H * 0.72,
    datum: { x: fx, y: fy - 26, w: fw, h: fh + 26, hand: 'palm' },
  });
  registerHeroObject(g.s.sceneKey, 'upgrade-key', fw, fh, W, H);
}

// ── 13 · the redemption gate: fund speed ≠ token speed ───────────────────────

export function redemptionGateScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'down', true, false);
  tokKicker(ctx, 'TRANSFER SPEED \u2260 REDEMPTION SPEED', t);

  // the two clocks — the token's clock (fast) and the fund's clock (slow)
  const cx1 = W * 0.24, cx2 = W * 0.55, cy = H * 0.34;
  const drawClock = (cx: number, label: string, sub: string, tone: string, delay: number, hands: [number, number]) => {
    const cp = clamp01((t - delay) / 560);
    if (cp <= 0) return;
    const r = 130;
    ctx.save();
    ctx.globalAlpha = cp;
    ctx.strokeStyle = rgba(tone, 0.8);
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 3;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r - 14), cy + Math.sin(a) * (r - 14));
      ctx.lineTo(cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4));
      ctx.stroke();
    }
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(hands[0]) * r * 0.55, cy + Math.sin(hands[0]) * r * 0.55);
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(hands[1]) * r * 0.75, cy + Math.sin(hands[1]) * r * 0.75);
    ctx.stroke();
    ctx.fillStyle = tone;
    ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 44px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy + r + 46);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 34px ${FONT_UI}`;
    ctx.fillText(sub, cx, cy + r + 88);
    ctx.restore();
    registerRect(`redeem:clock:${label}`, cx - r, cy - r, r * 2, r * 2 + 130);
  };
  drawClock(cx1, 'THE TOKEN', 'moves at software speed', PALETTE.upVivid, 240, [-1.1, 0.6]);
  drawClock(cx2, 'THE FUND', 'moves at fund speed', PALETTE.goldDisplay, 700, [2.6, 2.9]);
  // the rule chips
  const chips = [
    { label: 'BUIDL \u00b7 redeems via the transfer agent, on the fund\u2019s schedule', tone: 'gold', y: H * 0.575 },
    { label: 'BENJI \u00b7 25 bps fee if you exit within 30 days', tone: 'down', y: H * 0.575 + 66 },
  ];
  chips.forEach((C, i) => {
    const cp = clamp01((t - 1500 - i * 400) / 560);
    if (cp > 0) qChip(ctx, C.label, W * 0.10, C.y, { tone: C.tone, maxW: W * 0.62, land: { t0: 1500 + i * 400, t } });
  });
  if (s.source) sourceTag(ctx, W, s.source, 1010);
  sideHost(g, W * 0.875, {
    gesture: 'present', seed: 71, rig: 1.42, faceDir: 'left', groundY: H * 0.72,
    datumList: chips.map((C) => ({ x: W * 0.10, y: C.y, w: W * 0.60, h: 58, hand: 'palm' as const })),
  });
  registerHeroObject(g.s.sceneKey, 'redemption-clocks', cx2 - cx1 + 260, 260, W, H);
}
