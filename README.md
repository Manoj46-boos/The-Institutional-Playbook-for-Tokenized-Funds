# 🏛 The Institutional Playbook for Tokenized Funds — Video Studio

Renders the complete YouTube script — **"The Institutional Playbook for Tokenized Funds"** — as a premium stick-man documentary, frame by frame, and saves a YouTube-ready MP4.

**A NEW film on the same engine family — deliberately re-designed so it never reads as "the same video again":**

- **The Marble Vault design** — a deep vault-emerald world (never black, never the previous film's navy): brushed-platinum ink, aged-brass architecture, marble-paper chips, jade for "controlled", ruby for "exposure". Every room, rail and furniture piece re-drawn (vault grilles, ticker boards, breaker panels, ledger chains).
- **The Steward** — the new presenter: emerald-charcoal suit, brass tie, the T-monogram lapel pin on a brass disc.
- **The T monogram** — the brand glyph (watermark, wipes, chapter cards, end screen, thumbnail) is a new extruded ledger-T.
- **The Ledger Suite score** — 66 BPM, E-minor/G-major, the "Ledger Ascent" motif (E4-G4-B4-E5), six moods (marble → issuance → flow → vault → counsel → apex). Composed by code, royalty-free.
- **18 bespoke scenes** built for this script: the Saturday rail ($211M on a weekend), the tokenized-fund stack, the T+1 vs atomic settlement race, the whitelist gate, register-vs-ledger, the BUIDL anatomy, the Kinexys flow, the DTCC collateral pledge, the oracle, the bridge, the keys, the Parity upgrade-key case file, the redemption gate, the custody dossier, the legal wrapper, the global regimes timeline, the combined-weekend stress test and the four-questions playbook card.
- Karaoke captions, chapter cards with the T-sweep, reaction close-ups, upload kit + thumbnail generator, offline QA harness.

## The script (47 beats, ~13 min)

Grounded, on-screen-sourced facts: RWA.xyz (Dec 2026, ≈$42B ex-stablecoins), BlackRock BUIDL (≈$2.5B, seven public chains, one transfer agent), Franklin Templeton BENJI ($125M in 2023 → ≈$2.5B in 2026), JPMorgan Kinexys (≈$2B/day), DTCC collateral pilot (May 2025), Multichain (July 2023), Parity freeze (2017), OCC IL-1180 (Mar 2025), SEC Project Crypto (Jul 2025), MiCA, MAS Project Guardian, HKMA Ensemble.

## Render it

1. `npm install`
2. `npm run dev` → open http://localhost:3000 in Chrome/Edge
3. **Prepare project** (voiceover + score, cached) → **Render full MP4**

Headless: `node tools/render-kaggle.mjs --out film.mp4 --fps 30`
QA: `node tools/render-check.mjs`

*Educational content only — not investment, legal or tax advice.*
