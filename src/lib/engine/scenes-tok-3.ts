/**
 * TOK — THE TOKENIZED-FUNDS SCENES, part three.
 * Custody and the law: the custodian map, the legal wrapper, the global
 * regimes timeline. The combined weekend: the stress run and the
 * playbook card (the film's save card).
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
import { sourceTag, wrapText } from './charts';
import { tokBg, sideHost, qChip, tokKicker } from './scenes-tok-core';

// ── 14 · the custodian map: who may hold it ──────────────────────────────────

export function custodianMapScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'gold', true, true);
  tokKicker(ctx, 'CUSTODY \u00b7 THE LIVE FILE IN THE UNITED STATES', t);

  // the two-column dossier — OCC answered / SEC open
  const colW = W * 0.35;
  const x1 = W * 0.10, x2 = W * 0.50;
  const y0 = H * 0.20, ch = H * 0.42;
  const cols = [
    {
      x: x1, head: 'ANSWERED', tone: 'up',
      rows: ['OCC Interpretive Letter 1180 (Mar 2025):', 'national banks may custody digital assets'],
    },
    {
      x: x2, head: 'UNDER REVIEW', tone: 'gold',
      rows: ['SEC\u2019s qualified-custodian question', 'for advisory assets \u00b7 the live file'],
    },
  ];
  cols.forEach((C, i) => {
    const cp = clamp01((t - 240 - i * 320) / 620);
    if (cp <= 0) return;
    ctx.save();
    ctx.globalAlpha = cp;
    ctx.fillStyle = rgba('#0F2822', 0.94);
    roundRect(ctx, C.x, y0, colW, ch, 16);
    ctx.fill();
    ctx.strokeStyle = rgba(C.tone === 'up' ? PALETTE.upVivid : PALETTE.goldDisplay, 0.6);
    ctx.lineWidth = 3;
    roundRect(ctx, C.x, y0, colW, ch, 16);
    ctx.stroke();
    // the head stamp
    ctx.fillStyle = C.tone === 'up' ? PALETTE.upVivid : PALETTE.goldDisplay;
    ctx.font = `700 48px ${FONT_UI}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(C.head, C.x + 32, y0 + 56);
    // the rows
    C.rows.forEach((r, ri) => {
      ctx.fillStyle = ri === 0 ? PALETTE.ink : PALETTE.inkSoft;
      ctx.font = `600 ${ri === 0 ? LABEL_FLOOR : 36}px ${FONT_UI}`;
      ctx.fillText(r, C.x + 32, y0 + 130 + ri * 62);
    });
    ctx.restore();
    registerRect(`custody:col${i}`, C.x, y0, colW, ch);
  });
  // the Project Crypto banner — the priority line
  {
    const bp = clamp01((t - 1500) / 700);
    if (bp > 0) {
      ctx.save();
      ctx.globalAlpha = bp;
      const bw = W * 0.70, bh = 100;
      const bx = W * 0.12, by = H * 0.60;
      ctx.fillStyle = rgba('#0F2822', 0.95);
      roundRect(ctx, bx, by, bw, bh, 14);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.gold, 0.6);
      ctx.lineWidth = 3;
      roundRect(ctx, bx, by, bw, bh, 14);
      ctx.stroke();
      ctx.fillStyle = PALETTE.goldDisplay;
      ctx.font = `700 44px ${FONT_UI}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('SEC PROJECT CRYPTO \u00b7 JULY 2025', bx + 36, by + 36);
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.font = `600 36px ${FONT_UI}`;
      ctx.fillText('tokenization named a priority of the commission', bx + 36, by + 82);
      ctx.restore();
      registerRect('custody:project', bx, by, bw, bh);
    }
  }
  if (s.source) sourceTag(ctx, W, s.source, 1010);
  sideHost(g, W * 0.925, {
    gesture: 'present', seed: 73, rig: 1.40, faceDir: 'left', walk: true, groundY: H * 0.72,
  });
  registerHeroObject(g.s.sceneKey, 'custody-dossier', colW * 2 + 100, ch, W, H);
}

// ── 15 · the legal wrapper: token ≠ share ────────────────────────────────────

export function legalWrapperScene(g: SceneCtx): void {
  const { ctx, W, H, t } = g;
  tokBg(g, 'gold', true, false);
  tokKicker(ctx, 'THE TOKEN MIRRORS THE REGISTER', t);

  // the document stack — the wrapper the law actually reads
  const docs = [
    { name: 'PROSPECTUS', tone: 'gold' },
    { name: 'SUBSCRIPTION AGREEMENT', tone: 'gold' },
    { name: 'TRANSFER-AGENT RULES', tone: 'gold' },
  ];
  const dx = W * 0.085, dy0 = H * 0.22, dw = W * 0.30, dh = 120;
  docs.forEach((D, i) => {
    const dp = clamp01((t - 240 - i * 380) / 560);
    if (dp <= 0) return;
    const y = dy0 + i * 88;
    ctx.save();
    ctx.globalAlpha = dp;
    ctx.translate((1 - easeOutCubic(dp)) * -40, 0);
    ctx.fillStyle = rgba('#0F2822', 0.94);
    roundRect(ctx, dx, y, dw, dh, 12);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.goldDisplay, 0.55);
    ctx.lineWidth = 3;
    roundRect(ctx, dx, y, dw, dh, 12);
    ctx.stroke();
    // the seal
    ctx.strokeStyle = rgba(PALETTE.gold, 0.85);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(dx + 60, y + dh / 2, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = rgba(PALETTE.gold, 0.85);
    ctx.beginPath();
    ctx.arc(dx + 60, y + dh / 2, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 44px ${FONT_UI}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(D.name, dx + 110, y + dh / 2 - 4);
    ctx.restore();
    registerRect(`legal:doc${i}`, dx, y, dw, dh);
  });
  // the mirror equation — token ⇄ register entry
  {
    const mp = clamp01((t - 1500) / 800);
    if (mp > 0) {
      const eqY = H * 0.245;
      const tx = W * 0.455, rx = W * 0.615;
      ctx.save();
      ctx.globalAlpha = mp;
      // the token plate
      ctx.fillStyle = rgba(PALETTE.up, 0.95);
      roundRect(ctx, tx - 90, eqY - 44, 180, 88, 14);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.inkDeep, 0.7);
      ctx.lineWidth = 3;
      roundRect(ctx, tx - 90, eqY - 44, 180, 88, 14);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 40px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TOKEN', tx, eqY);
      // the register entry plate
      ctx.fillStyle = rgba('#0F2822', 0.95);
      roundRect(ctx, rx - 110, eqY - 44, 220, 88, 14);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.goldDisplay, 0.7);
      ctx.lineWidth = 3;
      roundRect(ctx, rx - 110, eqY - 44, 220, 88, 14);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.fillText('REGISTER', rx, eqY);
      // the mirror line
      ctx.strokeStyle = rgba(PALETTE.upVivid, 0.85);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(tx + 96, eqY);
      ctx.lineTo(rx - 116, eqY);
      ctx.stroke();
      ctx.font = `700 34px ${FONT_UI}`;
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.fillText('mirrors \u00b7 does not replace', (tx + rx) / 2, eqY - 66);
      ctx.restore();
      registerRect('legal:mirror', tx - 96, eqY - 70, rx - tx + 220, 140);
    }
  }
  // the verdict plate
  {
    const vp = clamp01((t - 2400) / 700);
    if (vp > 0) {
      ctx.save();
      ctx.globalAlpha = vp;
      const vw = 780, vh = 100;
      const vx = W * 0.415, vy = H * 0.52;
      ctx.fillStyle = rgba('#0F2822', 0.95);
      roundRect(ctx, vx, vy, vw, vh, 14);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.down, 0.75);
      ctx.lineWidth = 3.5;
      roundRect(ctx, vx, vy, vw, vh, 14);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 46px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('IF THEY DISAGREE \u2014 THE REGISTER WINS.', vx + vw / 2, vy + vh / 2);
      ctx.restore();
      registerRect('legal:verdict', vx, vy, vw, vh);
    }
  }
  // your rights live here — the wrapper note
  {
    const np = clamp01((t - 3000) / 700);
    if (np > 0) {
      ctx.save();
      ctx.globalAlpha = np;
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.font = `600 40px ${FONT_UI}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Your rights live in the fund documents \u2014 not in the token.', W * 0.415, H * 0.645);
      ctx.restore();
      registerText('legal:rights', W * 0.415 - 10, H * 0.645 - 26, 800, 52);
    }
  }
  sideHost(g, W * 0.885, {
    gesture: 'present', seed: 79, rig: 1.40, faceDir: 'left', groundY: H * 0.72,
  });
  registerHeroObject(g.s.sceneKey, 'legal-wrapper', dw, dh * 3 + 100, W, H);
}

// ── 16 · the regimes timeline: one answer, many rulebooks ────────────────────

export function regimesTimelineScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'gold', true, false);
  tokKicker(ctx, 'THE RULEBOOKS \u00b7 ONE ANSWER, MANY REGIMES', t);

  // the timeline spine — 2022 → 2026
  const x0 = W * 0.09, x1 = W * 0.86;
  const ty = H * 0.44;
  const sp = clamp01((t - 220) / 800);
  if (sp > 0) {
    ctx.save();
    ctx.strokeStyle = rgba(PALETTE.gold, 0.6);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x0, ty);
    ctx.lineTo(x0 + (x1 - x0) * easeInOutSine(sp), ty);
    ctx.stroke();
    // year ticks
    for (const yr of [2022, 2023, 2024, 2025, 2026]) {
      const fx = x0 + (x1 - x0) * ((yr - 2022) / 4);
      ctx.strokeStyle = rgba(PALETTE.inkSoft, 0.7);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx, ty - 12);
      ctx.lineTo(fx, ty + 12);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.font = `700 36px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(yr), fx, ty + 42);
    }
    ctx.restore();
  }
  // the regime flags — alternating above/below the spine
  const regimes = [
    { yr: 2022, label: 'MAS PROJECT GUARDIAN', sub: 'Singapore \u00b7 tokenized fund pilots', tone: 'up', above: true },
    { yr: 2023, label: 'EU DLT PILOT REGIME', sub: 'securities on DLT \u00b7 March 2023', tone: 'up', above: false },
    { yr: 2024, label: 'MiCA IN FORCE', sub: 'EU \u00b7 Dec 2024 \u00b7 HKMA Ensemble', tone: 'gold', above: true },
    { yr: 2025, label: 'OCC 1180 \u00b7 PROJECT CRYPTO', sub: 'US \u00b7 custody + priority', tone: 'gold', above: false },
    { yr: 2026, label: 'WRITING IN PUBLIC', sub: 'US \u00b7 the live file', tone: 'gold', above: true },
  ];
  regimes.forEach((R, i) => {
    const rp = clamp01((t - 800 - i * 380) / 560);
    if (rp <= 0) return;
    const fx = x0 + (x1 - x0) * ((R.yr - 2022) / 4);
    const tn = R.tone === 'up' ? PALETTE.upVivid : PALETTE.goldDisplay;
    ctx.save();
    ctx.globalAlpha = rp;
    // the stem
    const stemH = 46;
    const dirY = R.above ? -1 : 1;
    ctx.strokeStyle = rgba(tn, 0.7);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(fx, ty);
    ctx.lineTo(fx, ty + dirY * stemH);
    ctx.stroke();
    // the flag node
    ctx.fillStyle = rgba(tn, 0.95);
    ctx.beginPath();
    ctx.arc(fx, ty, 9, 0, Math.PI * 2);
    ctx.fill();
    // the label
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 38px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = R.above ? 'bottom' : 'top';
    ctx.fillText(R.label, fx, ty + dirY * (stemH + 8));
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = `600 32px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.fillText(R.sub, fx, ty + dirY * (stemH + 8) + (R.above ? -46 : 44));
    ctx.restore();
    registerRect(`regime:${i}`, Math.min(Math.max(110, fx - 150), 1480), ty - (R.above ? stemH + 96 : 0), 280, stemH + 100);
  });
  if (s.source) sourceTag(ctx, W, s.source, 1010);
  registerHeroObject(g.s.sceneKey, 'regimes-spine', x1 - x0, 220, W, H);
}

// ── 17 · the combined weekend: the stress run ────────────────────────────────

export function weekendRunScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  tokBg(g, 'down', true, true);
  tokKicker(ctx, 'ONE COMBINED WEEKEND \u00b7 EVERYTHING AT ONCE', t);

  // the clock spine — Friday evening → Sunday
  const x0 = W * 0.12, x1 = W * 0.86;
  const ty = H * 0.30;
  const sp = clamp01(t / 420);
  if (sp > 0) {
    ctx.save();
    ctx.strokeStyle = rgba(PALETTE.inkSoft, 0.5);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x0, ty);
    ctx.lineTo(x0 + (x1 - x0) * sp, ty);
    ctx.stroke();
    // the day markers
    for (const d of [['FRI', 0], ['SAT', 0.5], ['SUN', 1]] as Array<[string, number]>) {
      const fx = x0 + (x1 - x0) * d[1];
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `700 40px ${FONT_UI}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(d[0], fx, ty + 40);
      ctx.strokeStyle = rgba(PALETTE.inkSoft, 0.6);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx, ty - 10);
      ctx.lineTo(fx, ty + 10);
      ctx.stroke();
    }
    ctx.restore();
  }
  // the four shocks — each lands on the spine, each one a chip
  const shocks = [
    { at: 0.12, label: 'A SUBSCRIBER WANTS OUT', tone: 'gold', dy: -96 },
    { at: 0.36, label: 'THE PRICE FEED STALLS', tone: 'down', dy: 96 },
    { at: 0.62, label: 'THE BRIDGE PAUSES FOR MAINTENANCE', tone: 'down', dy: -96 },
    { at: 0.85, label: 'THE SIGNER IS ON A FLIGHT', tone: 'down', dy: 96 },
  ];
  const live = !!s.live;
  shocks.forEach((SH, i) => {
    const delay = live ? 260 + i * 900 : 500 + i * 800;
    const shp = clamp01((t - delay) / 560);
    if (shp <= 0) return;
    const fx = x0 + (x1 - x0) * SH.at;
    const tn = SH.tone === 'down' ? PALETTE.down : PALETTE.goldDisplay;
    ctx.save();
    ctx.globalAlpha = shp;
    // the shock node
    ctx.fillStyle = rgba(tn, 0.95);
    ctx.beginPath();
    ctx.arc(fx, ty, 11, 0, Math.PI * 2);
    ctx.fill();
    if (shp > 0.6 && shp < 0.72) impactRing(ctx, fx, ty, t, delay + 380, 110, 1.4, tn);
    // the shock chip
    qChip(ctx, SH.label, Math.max(x0, Math.min(x1 - 460, fx - 230)), ty + SH.dy, { tone: SH.tone, maxW: 520, land: { t0: delay, t } });
    ctx.restore();
    registerRect(`stress:shock${i}`, fx - 20, ty + SH.dy - 20, 40, 40);
  });
  // the "it is now Sunday" plate
  if (live) {
    const sp2 = clamp01((t - 5200) / 700);
    if (sp2 > 0) {
      ctx.save();
      ctx.globalAlpha = sp2;
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 62px ${FONT_DISPLAY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('IT IS NOW SUNDAY.', W * 0.5, H * 0.60);
      ctx.fillStyle = PALETTE.downVivid;
      ctx.font = `700 44px ${FONT_UI}`;
      ctx.fillText('And the token still says you own it.', W * 0.5, H * 0.60 + 62);
      ctx.restore();
      registerText('stress:sunday', W * 0.5 - 480, H * 0.60 - 40, 960, 120);
    }
  } else {
    // the setup plate — the exercise framing
    const sp0 = clamp01(t / 480);
    if (sp0 > 0) {
      ctx.save();
      ctx.globalAlpha = sp0;
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `700 54px ${FONT_DISPLAY}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Not four comfortable checks.', W * 0.30, H * 0.565);
      ctx.fillText('One weekend, everything misbehaving.', W * 0.30, H * 0.565 + 62);
      ctx.restore();
      registerText('stress:setup', W * 0.30 - 8, H * 0.565 - 40, 900, 130);
    }
  }
  sideHost(g, W * 0.115, {
    gesture: live ? 'present' : 'present', seed: 89, rig: 1.40, faceDir: 'right', walk: true, groundY: H * 0.74,
    headShake: live && t > 5200 ? 0.6 : 0,
    datumList: shocks.map((SH) => ({ x: x0 + (x1 - x0) * SH.at - 230, y: ty + SH.dy - 30, w: 460, h: 60, hand: 'point' as const })),
  });
  registerHeroObject(g.s.sceneKey, 'weekend-spine', x1 - x0, 220, W, H);
}

// ── 18 · the playbook card: the four questions (the save card) ───────────────

export function playbookCardScene(g: SceneCtx): void {
  const { ctx, W, H, t } = g;
  tokBg(g, 'gold', true, true);
  tokKicker(ctx, 'KEEP THE FOUR QUESTIONS', t);

  // the card — the film's save card
  const cx = W * 0.12, cy = H * 0.185, cw = W * 0.56, chh = 530;
  const cp = clamp01((t - 220) / 620);
  if (cp > 0) {
    ctx.save();
    ctx.globalAlpha = cp;
    ctx.fillStyle = rgba('#0F2822', 0.96);
    roundRect(ctx, cx, cy, cw, chh, 20);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.goldDisplay, 0.6);
    ctx.lineWidth = 3.5;
    roundRect(ctx, cx, cy, cw, chh, 20);
    ctx.stroke();
    // the card header
    ctx.fillStyle = PALETTE.goldDisplay;
    ctx.font = `700 48px ${FONT_DISPLAY}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('THE INSTITUTIONAL PLAYBOOK', cx + 40, cy + 50);
    ctx.fillStyle = rgba(PALETTE.gold, 0.85);
    ctx.fillRect(cx + 40, cy + 84, 220, 6);
    ctx.restore();
    registerRect('playbook:card', cx, cy, cw, chh);
  }
  // the four questions
  const qs = [
    'Who is the transfer agent of record \u2014 and what does it say when the chain disagrees?',
    'What happens to pricing if the oracle stalls for 48 hours?',
    'Who can sign \u2014 and who is the backup signer?',
    'What is the redemption commitment while every market is closed?',
  ];
  const qx = cx + 44, qy0 = cy + 116;
  qs.forEach((Q, i) => {
    const qp = clamp01((t - 700 - i * 520) / 560);
    if (qp <= 0) return;
    const y = qy0 + i * 98;
    ctx.save();
    ctx.globalAlpha = qp;
    ctx.translate((1 - easeOutCubic(qp)) * 26, 0);
    // the numeral
    ctx.fillStyle = PALETTE.goldDisplay;
    ctx.font = `700 52px ${FONT_DISPLAY}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), qx, y + 20);
    // the question, wrapped
    ctx.font = `600 36px ${FONT_UI}`;
    const lines = wrapText(ctx, Q, cw - 170, 34, 600);
    lines.forEach((ln, li) => {
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText(ln, qx + 76, y + li * 40);
    });
    ctx.restore();
    registerText(`playbook:q${i}`, qx, y - 22, cw - 170, lines.length * 40 + 18);
  });
  // the side host presenting the card
  sideHost(g, W * 0.875, {
    gesture: 'present', seed: 97, rig: 1.45, faceDir: 'left', walk: true, groundY: H * 0.66,
    datumList: qs.map((Q, i) => ({ x: qx, y: qy0 + i * 98, w: cw - 170, h: 64, hand: 'palm' as const })),
  });
  registerHeroObject(g.s.sceneKey, 'playbook-card', cw, chh, W, H);
}
