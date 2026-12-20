/**
 * TOK — SHARED SCENE CORE. The helpers every bespoke scene of the
 * tokenized-funds film draws through: the vault room background, the
 * section kicker, the companion presenter (the Steward) and the
 * question chip. Adapted from the previous film's engine with the
 * MARBLE VAULT material system (emerald glass cards, brass hairlines,
 * platinum ink, jade = controlled, ruby = exposure).
 */

import { SceneCtx } from './scene-context';
import { clamp01, easeOutCubic, easeInOutSine, hash01, hashStr, landIn, clamp } from './easing';
import {
  PALETTE, rgba, paintBg, scenePlate, chapterFamily,
  roundRect, FONT_UI, LABEL_FLOOR,
} from './theme';
import { impactRing } from './effects';
import { registerRect } from './collision';
import { registerFigure } from './scale-law';
import { drawStickmanV2, talkAt } from './stickman-v2';
import { Stickman, POSES, blendPose, nodPulse, accentPulse, launchPulse, walkIn, take } from './stickman';
import { wrapText } from './charts';
import { reactionStart } from './scene-context';
import { resolveProp } from './scene-props';
import { RIG, ampFor } from './perception';

// ── the vault room ───────────────────────────────────────────────────────────

/** The vault room: emerald plate + brass hairline floor. `furniture:false`
 *  lets a scene retire the wall props when they graze content. */
export function tokBg(g: SceneCtx, plate?: 'up' | 'down' | 'gold' | 'neutral', furniture = true, deep = false): void {
  const { ctx, W, H, t } = g;
  paintBg(ctx, W, H, t, g.chapterTone);
  scenePlate(ctx, W, H, plate ?? (g.chapterIdx % 2 === 1 ? 'gold' : 'up'), 0.95, chapterFamily(g.chapterIdx), { furniture });
  // the flat-frame lift: large low-contrast emerald fields with small ink
  // islands read as empty at the phone feed; the deep vignette darkens the
  // outer field toward midnight so the content island stays lit.
  if (deep) {
    const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 1.05);
    vg.addColorStop(0, 'rgba(4,16,13,0)');
    vg.addColorStop(1, 'rgba(4,16,13,0.58)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }
  // the vault floor: hairline horizon + receding marble seams, with a
  // deterministic per-chapter pitch/depth/horizon (same law, different
  // drafting per chapter — no two chapters share one floor)
  const chK = g.chapterIdx;
  const pitch = 38 + (chK % 3) * 8;
  const rowsN = 3 + (chK % 2);
  const hzY = H * (0.65 + ((chK * 7) % 3) * 0.012);
  ctx.save();
  ctx.strokeStyle = rgba(PALETTE.ink, 0.16);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(W * 0.04, hzY);
  ctx.lineTo(W * 0.46, hzY);
  ctx.moveTo(W * 0.54, hzY);
  ctx.lineTo(W * 0.96, hzY);
  ctx.stroke();
  ctx.strokeStyle = rgba(PALETTE.ink, 0.07);
  for (let i = 1; i <= rowsN; i++) {
    const y = hzY + i * pitch;
    const inset = i * 92;
    ctx.beginPath();
    ctx.moveTo(W * 0.04 + inset, y);
    ctx.lineTo(W * 0.96 - inset, y);
    ctx.stroke();
  }
  ctx.restore();
}

interface SideHostOpts {
  gesture?: string;
  seed?: number;
  groundY?: number;
  rig?: number;
  faceDir?: 'left' | 'right';
  reaction?: number;
  reactionPose?: string;
  faceTarget?: number;
  prop?: 'holdCard' | 'coinStack';
  propData?: { value: string; label: string };
  datumList?: Array<{ x: number; y: number; w: number; h: number; hand?: 'point' | 'palm' | 'fist' }>;
  contact?: { x: number; y: number; hand?: 'palm' | 'fist' | 'point'; bend?: 1 | -1; easeAt?: number };
  pointAt?: { x: number; y: number; w: number; h: number; hand?: 'point' | 'palm' | 'fist'; enforce?: boolean; touch?: boolean };
  datum?: { x: number; y: number; w: number; h: number; hand?: 'point' | 'palm' | 'fist' };
  walk?: boolean;
  walkFor?: 'beat' | 'group';
  briefcase?: boolean;
  headYawChase?: number;
  lookChase?: number;
  headShake?: number;
}

/**
 * The side presenter — the Steward at companion scale, sentence-keyed
 * gesture cycle, contact verb against the scene's hero object.
 */
export function sideHost(g: SceneCtx, x: number, opts: SideHostOpts = {}): void {
  const { ctx, H } = g;
  const {
    gesture = 'present', seed = 3, groundY: groundYIn = H * 0.66,
    rig: rigIn = 1.55, faceDir = 'left', reaction = 0, reactionPose = 'aha', faceTarget = 1.4,
    prop, propData, contact, pointAt, datum, walk: walkOpt, walkFor = 'group', briefcase,
    headYawChase, lookChase, headShake = 0,
  } = opts;
  const key = g.s.sceneKey ?? 'host';
  const arrivalTier = Math.floor(hashStr(key) * 3) % 3;
  const nudge = (hashStr(key + '\u00b7n') - 0.5) * 44;
  const groundY = opts.groundY !== undefined ? groundYIn : H * 0.66;
  const rig = Math.min(rigIn, RIG.PRESENTER_SIDE);
  void groundYIn;
  const datumList = Array.isArray(opts.datumList) && opts.datumList.length
    ? opts.datumList : null;
  const activeIdx = datumList ? Math.min(datumList.length - 1, g.sentenceIndex) : -1;
  const rotated = datumList ? datumList[activeIdx] : undefined;
  const onsetBeatMs = g.beatT - g.sentenceOnsetT;
  const U4_LEAD_MS = 200;
  let rotated2 = rotated;
  if (rotated && datumList && activeIdx > 0) {
    const prev = datumList[activeIdx - 1];
    const bp2 = clamp01((g.sentenceOnsetT - U4_LEAD_MS) / 480);
    if (bp2 > 0 && bp2 < 1) {
      const e2 = easeOutCubic(bp2);
      rotated2 = {
        x: prev.x + (rotated.x - prev.x) * e2,
        y: prev.y + (rotated.y - prev.y) * e2,
        w: prev.w + (rotated.w - prev.w) * e2,
        h: prev.h + (rotated.h - prev.h) * e2,
        hand: rotated.hand,
      };
    }
  }
  let aimInReach = true;
  let contact2 = contact ?? (rotated2 ?? datum ?? pointAt
    ? (() => {
        const aim = rotated2 ?? datum ?? pointAt;
        const edgeX = faceDir === 'left'
          ? aim.x + (aim.w ?? 0) + 10
          : aim.x - 10;
        const edgeY = aim.y + Math.min((aim.h ?? 0) * 0.42, 130);
        const reach = 118 * rig;
        const dx = edgeX - x;
        const dy = edgeY - (groundY - 120);
        const outOfReach = Math.hypot(dx, dy) > reach;
        aimInReach = !outOfReach;
        return {
          x: outOfReach ? (faceDir === 'left' ? x - reach * 0.95 : x + reach * 0.95) : edgeX,
          y: outOfReach ? (groundY - 120) + (dy / (Math.hypot(dx, dy) || 1)) * reach * 0.95 : edgeY,
          hand: (aim.hand ?? 'point') as 'point' | 'palm' | 'fist',
          easeAt: rotated ? U4_LEAD_MS : undefined,
        };
      })()
    : {
        x: faceDir === 'left' ? x - 62 : x + 62,
        y: groundY - 58,
        hand: 'palm',
      });
  const pointAt2 = pointAt;
  // the scarf-grab shock take on the reaction windows
  {
    const r0s = reactionStart(g.s.sceneKey, g.t, g.d);
    if (r0s >= 0 && g.t - r0s < 600) {
      contact2 = { x: x + nudge - 26, y: groundY - 158, hand: 'palm' };
    }
  }
  const CALM_POOL = ['present', 'presentLow', 'palmTable'] as const;
  const calmKey = hashStr(String(g.s.sceneKey ?? 'host') + '\u00b7pool');
  const gestureIn = gesture === 'present'
    ? CALM_POOL[Math.floor(calmKey * CALM_POOL.length) % CALM_POOL.length]
    : gesture;
  const gid = hashStr(g.sentenceId ?? `${x}`);
  const cycle = ['talkB', gestureIn, 'talkC', gestureIn, 'pointR', 'talkA'];
  const gi = Math.floor(gid * cycle.length) % cycle.length;
  let pose = blendPose(
    Stickman.poseAt(g.t, { gesture: gestureIn, speaking: g.speaking, seed, sentenceId: g.sentenceId, prevSentenceId: g.prevSentenceId, sentenceT: g.sentenceT, wordTimes: g.gWordTimes, words: g.wordTexts, pointBias: faceDir }),
    POSES[cycle[gi]],
    0.22
  );
  if (reaction > 0) {
    pose = blendPose(pose, POSES[reactionPose] ?? POSES.aha, reaction);
  }
  const r0 = reactionStart(g.s.sceneKey, g.t, g.d);
  if (r0 >= 0) pose = take(pose, g.t, r0);
  const talk = g.speaking ? talkAt(g.beatT, g.wordTimes) : 0;
  const smr = g.speaking ? accentPulse(g.beatT, g.wordTimes, g.wordTexts) : 0;
  const walk = walkOpt ?? arrivalTier === 1;
  const walkClock = walkFor === 'beat' ? g.beatT : g.sceneT;
  let px = x + nudge;
  let walkPhase: number | undefined;
  if (walk && walkClock < 1100) {
    const runVar = hash01(11 * 3.31);
    const runway = 560 + runVar * 280;
    const cadence = 0.95 + hash01(11 * 7.77) * 0.3;
    const from = faceDir === 'left' ? px + runway : px - runway;
    const w = walkIn(walkClock, from, px, 1100 / cadence, POSES[gesture] ?? POSES.present, rig, 12.7);
    px = w.x;
    if (w.walking) { pose = w.pose; walkPhase = w.phase; }
  }
  const alpha = 0.85 + 0.15 * clamp01(g.sceneT / 180);
  if (headYawChase !== undefined) {
    pose.headYaw = clamp(
      (pose.headYaw ?? 0) * 0.2 + headYawChase * 14,
      -14, 14,
    );
  }
  if (rotated) {
    const yawP = clamp01(g.sentenceOnsetT / 300);
    const yawSign = (rotated.x + (rotated.w ?? 0) / 2) < px ? -1 : 1;
    pose.headYaw = clamp(
      (pose.headYaw ?? 0) * 0.2 + yawSign * 14 * yawP,
      -14, 14,
    );
  }
  const look = lookChase !== undefined ? clamp(lookChase, -1, 1) : (faceDir === 'left' ? -0.35 : 0.35);
  const caseReq = briefcase ?? (walk || undefined);
  if (headShake > 0.02) {
    pose = { ...pose, headYaw: (pose.headYaw ?? 0) + Math.sin(g.t / 64) * 12 * headShake };
  }
  drawStickmanV2(ctx, px, groundY, rig, g.t, {
    pose, alpha, look,
    scarf: true, hostBody: true, parallax: true,
    nod: g.speaking ? nodPulse(g.beatT, g.wordTimes) : 0,
    talk, smear: smr, armSmear: smr,
    walkPhase,
    squash: (walkPhase !== undefined ? Math.max(0, Math.sin(walkPhase * Math.PI * 2) * 0.5) : 0)
      + smr * 0.08 * ampFor(rig).accent,
    stretch: (walkPhase !== undefined ? Math.max(0, -Math.sin(walkPhase * Math.PI * 2) * 0.4) : 0)
      + (g.speaking ? launchPulse(g.beatT, g.wordTimes) * 0.5 * ampFor(rig).accent : 0),
    faceScale: 1.12 + (faceTarget - 1.12) * reaction,
    wordTexts: g.wordTexts, wordTimes: g.wordTimes, beatT: g.beatT,
    sceneT: g.sceneT,
    prop, holdCardData: propData,
    contact: contact2, pointAt: pointAt2,
    briefcase: caseReq === undefined ? undefined : resolveProp(g.s.sceneKey, 'briefcase', caseReq),
    subject: true, figureTag: `${g.s.sceneKey}-host`,
  }, seed);
  registerFigure(g.s.sceneKey, `${g.s.sceneKey}-host`, 'participant', rig, H, true);
  if (rotated && aimInReach && contact2 && contact2.easeAt !== undefined) {
    const arrival = activeIdx === 0
      ? contact2.easeAt + 480
      : onsetBeatMs + U4_LEAD_MS + 480;
    const dtap = g.t - arrival;
    if (dtap >= 0 && dtap < 320) {
      impactRing(ctx, contact2.x, contact2.y, g.t, arrival, 78, 1.35);
      ctx.save();
      ctx.globalAlpha = 0.85 * (1 - dtap / 320);
      ctx.fillStyle = PALETTE.goldDisplay;
      ctx.beginPath();
      ctx.arc(contact2.x, contact2.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

/** A question / statement chip — emerald glass, brass hairline, tone dot. */
export function qChip(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  opts: { tone?: string; w?: number; size?: number; align?: 'left' | 'center'; maxW?: number; land?: { t0: number; t: number } } = {}
): number {
  const { tone = 'gold', w, size = 34, align = 'left', maxW, land } = opts;
  let fit = size;
  let rows = [text];
  if (maxW && maxW > 0) {
    ctx.font = `700 ${size}px ${FONT_UI}`;
    let tw = ctx.measureText(text).width;
    while (tw + 96 > maxW && fit > 30) {
      fit -= 1;
      ctx.font = `700 ${fit}px ${FONT_UI}`;
      tw = ctx.measureText(text).width;
    }
    if (tw + 96 > maxW) {
      const wrapped = wrapText(ctx, text, maxW - 96, fit, 700);
      if (wrapped.length > 2) {
        throw new Error(`qChip: copy cannot fit two rows at the 30px floor — widen maxW: "${text}" (${wrapped.length} rows)`);
      }
      rows = wrapped.slice(0, 2);
    }
  }
  const twoRow = rows.length > 1;
  const chipH = twoRow ? 96 : 58;
  const tn = tone === 'up' ? PALETTE.up : tone === 'down' ? PALETTE.down : tone === 'gold' ? PALETTE.goldDisplay : PALETTE.ink;
  ctx.save();
  ctx.font = `700 ${fit}px ${FONT_UI}`;
  const tw2 = twoRow
    ? Math.max(...rows.map((r: string) => ctx.measureText(r).width))
    : ctx.measureText(text).width;
  const cw = w ?? tw2 + 96;
  const cx = align === 'center' ? x - cw / 2 : x;
  registerRect(`qchip:${text}@${Math.round(y)}`, cx, y, cw, chipH);
  if (land) {
    const L = landIn(land.t0, 620, land.t);
    if (L.alpha <= 0) { ctx.restore(); return cw; }
    ctx.globalAlpha = L.alpha;
    ctx.translate(0, L.dy);
    ctx.translate(cx + cw / 2, y + chipH / 2);
    ctx.scale(L.scale, L.scale);
    ctx.translate(-(cx + cw / 2), -(y + chipH / 2));
  }
  if (land) {
    const now = land.t;
    const grammar = Math.abs(hashStr(`qchip:${text}@${Math.round(y)}`)) % 3;
    if (grammar === 1) {
      const sw = clamp01((now - land.t0) / 320);
      if (sw > 0 && sw < 1) {
        ctx.save();
        ctx.strokeStyle = rgba(PALETTE.gold, 0.85 * (1 - sw * 0.4));
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + 14, y + chipH + 12);
        ctx.lineTo(cx + 14 + (cw - 28) * easeOutCubic(sw), y + chipH + 12);
        ctx.stroke();
        ctx.restore();
      }
    } else if (grammar === 2) {
      const gAge = now - land.t0;
      if (gAge > 0 && gAge < 640) {
        ctx.save();
        const gp = 1 - gAge / 640;
        ctx.strokeStyle = rgba(tone === 'down' ? PALETTE.downVivid : tone === 'up' ? PALETTE.upVivid : PALETTE.goldDisplay, 0.4 * gp);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx + cw / 2, y + chipH / 2, cw * 0.62 + (1 - gp) * 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
  ctx.fillStyle = rgba('#0F2822', 0.92);
  roundRect(ctx, cx, y, cw, chipH, 12);
  ctx.fill();
  ctx.strokeStyle = rgba(PALETTE.gold, 0.45);
  ctx.lineWidth = 2;
  roundRect(ctx, cx, y, cw, chipH, 12);
  ctx.stroke();
  // the tone dot
  ctx.fillStyle = tn;
  ctx.beginPath();
  ctx.arc(cx + 34, y + chipH / 2, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  if (twoRow) {
    ctx.fillText(rows[0], cx + 58, y + 30);
    ctx.fillText(rows[1], cx + 58, y + 68);
  } else {
    ctx.fillText(text, cx + 58, y + 30);
  }
  ctx.restore();
  return cw;
}

/** The section kicker — a small-caps brass eyebrow that sits INLINE with
 *  the fixed channel watermark (the breadcrumb lockup). */
export function tokKicker(ctx: CanvasRenderingContext2D, text: string, t: number, y = 72): void {
  const a = clamp01((t - 120) / 400);
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a;
  const x = 508;
  ctx.font = `600 ${LABEL_FLOOR}px ${FONT_UI}`;
  let kickerSize = LABEL_FLOOR;
  while (x + 58 + ctx.measureText(text).width > 1760 && kickerSize > 30) {
    kickerSize -= 1;
    ctx.font = `600 ${kickerSize}px ${FONT_UI}`;
  }
  ctx.fillStyle = rgba(PALETTE.gold, 0.85);
  ctx.fillRect(x, y - 3, 44, 6);
  ctx.font = `600 ${kickerSize}px ${FONT_UI}`;
  try { (ctx as unknown as { letterSpacing?: string }).letterSpacing = `${(kickerSize * 0.06).toFixed(2)}px`; } catch { /* engine without letterSpacing */ }
  ctx.fillStyle = PALETTE.goldDeep;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 58, y);
  try { (ctx as unknown as { letterSpacing?: string }).letterSpacing = '0px'; } catch { /* reset */ }
  ctx.restore();
}

// re-export easeInOutSine so scene files draw from one clock vocabulary
export { easeInOutSine };
