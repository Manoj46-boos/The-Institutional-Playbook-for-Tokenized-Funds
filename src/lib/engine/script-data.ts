/**
 * THE SCRIPT — "The Institutional Playbook for Tokenized Funds"
 * Structured as chapters → beats. Every beat carries the exact voiceover
 * text plus the on-screen scene direction. Facts are sourced on screen
 * (the `source` prop rides each data beat).
 *
 * TOK scene families (scenes-tok-*.ts):
 *   sundayRail · anatomyStack · settleRace · whitelistGate ·
 *   registerVsLedger · buidlAnatomy · kinexysFlow · collateralPledge ·
 *   oracleTap · bridgeGap · keyCustody · upgradeKey · redemptionGate ·
 *   custodianMap · legalWrapper · regimesTimeline · weekendRun · playbookCard
 * Reused generic scenes: host · bigText · statCards · chartJourney ·
 *   pieChart · quoteCard · commentPrompt · endScreen
 */

export interface BeatSpec {
  /** Voiceover text (verbatim from the script) */
  vo: string;
  /** ms of silence after this beat */
  pauseAfter?: number;
  /** scene props; `sceneKey` groups consecutive beats into one continuous scene */
  scene: { type: string; sceneKey: string; [k: string]: unknown };
  /** per-beat vocal direction → TTS rate/pitch offsets */
  voStyle?: 'calm' | 'neutral' | 'urgent' | 'reveal' | 'quote';
  /** a completely different Edge voice for this beat */
  voice?: string;
  /** duck the BGM to near-silence just before this beat's payoff line */
  dropOut?: boolean;
}

export interface ChapterSpec {
  id: string;
  title: string;
  beats: BeatSpec[];
  /** the VO-cache key namespace this chapter occupies (defaults to
   *  its cut-array position). */
  voiceKeyCi?: number;
}

const P = (type: string, sceneKey: string, props: Record<string, unknown> = {}) => ({
  type,
  sceneKey,
  ...props,
});

export const SCRIPT: ChapterSpec[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 01 | THE COLD OPEN — "Saturday, 4:47 PM"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch1',
    title: 'Saturday, 4:47 PM',
    beats: [
      {
        // The hook: the film's strongest frame first — the weekend settlement
        // event that opens the whole playbook. Real event: in March 2025,
        // Securitize moved ~$211M of BlackRock's BUIDL (sBUIDL) across
        // chains on a Saturday, outside every banking window.
        vo:
          'On a Saturday afternoon in March 2025, roughly 211 million dollars of a BlackRock-managed fund changed hands. Not over a wire. Not through a clearinghouse. The transfer settled across a blockchain rail — on a weekend, while every bank on Earth was closed.',
        pauseAfter: 360,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('sundayRail', 'c1-sunday', {
          opening: true,
          clock: 'SAT \u00b7 4:47 PM',
        }),
      },
      {
        vo:
          'The fund was BUIDL — BlackRock\u2019s tokenized dollar fund. And the quiet fact underneath that afternoon is the reason for this film: the asset did not change. The plumbing did.',
        pauseAfter: 820,
        voStyle: 'reveal',
        scene: P('sundayRail', 'c1-sunday', {
          opening: true,
          moved: true,
        }),
      },
      {
        vo:
          'That distinction matters more than any headline about crypto. A tokenized fund is the same legal creature your asset manager has run for decades — one prospectus, one net asset value, one transfer agent. What changed is where the record of ownership lives, and how fast it can move.',
        pauseAfter: 640,
        scene: P('bigText', 'c1-distinction', {
          lines: ['SAME FUND.', 'NEW PLUMBING.'],
        }),
      },
      {
        vo:
          'The scale is no longer a pilot. By December 2026, industry trackers put tokenized funds, private credit and treasuries — the assets themselves, not the stablecoins — at roughly forty-two billion dollars on-chain, spread across more than sixty funds.',
        pauseAfter: 560,
        scene: P('statCards', 'c1-market', {
          sceneTitle: 'The runway, plainly',
          source: 'RWA.xyz \u00b7 December 2026 \u00b7 excludes stablecoins',
          cards: [
            { big: '60+', label: 'funds now', tone: 'up' },
            { big: '24/7', label: 'always open', tone: 'gold' },
            { big: '\u2248$42B', label: 'on-chain today', tone: 'gold' },
          ],
        }),
      },
      {
        vo:
          'You cannot control where the rails go next. You can control how you evaluate them. This film follows the institutions that actually rebuilt the plumbing — BlackRock, Franklin Templeton, JPMorgan, DTCC — and then walks the risk ledger they now carry.',
        pauseAfter: 620,
        voStyle: 'calm',
        scene: P('host', 'c1-thesis', {
          stage: 'spot',
          expression: 'warm', gesture: 'heroPresent',
          entrance: 'walk',
          headline: 'The ledger moves faster\nthan the trust behind it.',
          sub: 'The institutions\u2019 playbook \u2014 and the risks they now own.',
          kicker: 'THE INSTITUTIONAL PLAYBOOK \u00b7 THE COLD OPEN',
        }),
      },
      {
        vo:
          'We will take it in four layers: what tokenization actually changes; where the real money already runs; what can break; and who the law says owns what. Then we will run the whole structure through one combined weekend stress test.',
        pauseAfter: 480,
        scene: P('anatomyStack', 'c1-layers', {}),
      },
      {
        vo:
          'Because a system that only works when every market is open is not a system. It is a fair-weather arrangement.',
        pauseAfter: 780,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('anatomyStack', 'c1-layers', {
          tease: true,
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 02 | THE PLUMBING — what tokenization actually changes
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch2',
    title: 'The plumbing',
    beats: [
      {
        vo: 'Start with the plumbing.',
        pauseAfter: 340,
        scene: P('host', 'c2-lead', {
          stage: 'spot',
          gesture: 'count2',
          entrance: 'walk',
          headline: 'Tokenization does not change\nwhat a fund owns.',
          sub: 'It changes where the record lives \u2014 and how fast it moves.',
          kicker: 'LAYER ONE \u00b7 WHAT ACTUALLY CHANGES',
        }),
      },
      {
        vo:
          'A tokenized fund is still a fund. Its share class is registered, its assets are held by a custodian, its net asset value is struck once a day by the same kind of administrator as any mutual fund. The new piece sits in the middle: the share register itself is mirrored onto a blockchain, entry by entry.',
        pauseAfter: 560,
        scene: P('anatomyStack', 'c2-stack', {
          deep: true,
        }),
      },
      {
        vo:
          'So the stack reads top to bottom: the fund and its prospectus on top. Beneath it, a licensed transfer agent keeping the official register. Beneath that, the chain — the mirrored ledger where each share is a token. And at the bottom, your wallet: the address that can move the token.',
        pauseAfter: 620,
        scene: P('anatomyStack', 'c2-stack', {
          deep: true,
          walk: true,
        }),
      },
      {
        vo:
          'Now compare the two speeds. Sell a conventional fund share today and settlement takes one business day — T-plus-one, between institutions, through intermediaries. A tokenized share can settle delivery-versus-payment in seconds: the token and the payment swap in the same transaction, with no gap in between.',
        pauseAfter: 560,
        scene: P('settleRace', 'c2-race', {}),
      },
      {
        vo:
          'That gap is not cosmetic. Between trade and settlement, the seller carries exposure and the collateral sits idle. Hours matter to a treasury desk. Days matter to a whole portfolio.',
        pauseAfter: 700,
        voStyle: 'reveal',
        scene: P('settleRace', 'c2-race', {
          zoom: true,
        }),
      },
      {
        vo:
          'And the token enforces its own rules. In BUIDL, every transfer is checked against a whitelist of approved wallets before it can move. Compliance stops being a memo to your broker and becomes code the share itself carries.',
        pauseAfter: 620,
        scene: P('whitelistGate', 'c2-whitelist', {}),
      },
      {
        vo:
          'But here is the part the brochures skip: the chain is not the official record. The transfer agent is. The ledger mirrors the register — and if the two ever disagree, the register wins. The token is a claim on the books, not the books themselves.',
        pauseAfter: 760,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('registerVsLedger', 'c2-register', {}),
      },
      {
        vo:
          'One fund shows how serious this is. BlackRock\u2019s BUIDL lives on Ethereum — and since 2025 it has also lived on Solana, Aptos, Arbitrum, Avalanche, Optimism and Polygon. Seven public rails, one transfer agent of record, one official register.',
        pauseAfter: 560,
        scene: P('statCards', 'c2-chains', {
          sceneTitle: 'One fund, seven rails',
          source: 'Securitize \u00b7 BlackRock BUIDL \u00b7 chain expansions 2024\u20132025',
          cards: [
            { big: '1', label: 'the register', tone: 'gold' },
            { big: '7', label: 'public chains', tone: 'up' },
            { big: '1', label: 'transfer agent of record', tone: 'down' },
          ],
        }),
      },
      {
        vo: 'Where it sits is not the same as what you legally own. That distinction carries the whole rest of this film.',
        pauseAfter: 840,
        voStyle: 'reveal',
        scene: P('bigText', 'c2-transition', {
          lines: ['WHERE IT SITS', '\u2260 WHAT YOU OWN'],
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 03 | THE MONEY — the products and who runs them
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch3',
    title: 'The money',
    beats: [
      {
        vo:
          'Now watch what the majors actually built — because the design choices they made are the playbook.',
        pauseAfter: 480,
        scene: P('host', 'c3-lead', {
          stage: 'spot',
          gesture: 'present',
          entrance: 'walk',
          headline: 'The design choices\nare the playbook.',
          sub: 'What the issuers shipped \u2014 and what they quietly kept.',
          kicker: 'LAYER TWO \u00b7 THE MONEY',
        }),
      },
      {
        vo:
          'BUIDL itself is the case study. The token holds a steady one-dollar net asset value. Yield accrues daily and is paid monthly — in new tokens, minted straight to the holder. Transfers are restricted to whitelisted wallets. And the token is not trapped: wrapped versions of it are already used as collateral in decentralized-finance markets.',
        pauseAfter: 620,
        scene: P('buidlAnatomy', 'c3-buidl', {
          source: 'BlackRock \u00b7 Securitize \u00b7 BUIDL fund documents',
        }),
      },
      {
        vo:
          'Franklin Templeton got there first. Its BENJI money-market fund tokenized in 2021 — long before tokenization was a conference keynote — and has grown from roughly one hundred twenty-five million dollars in mid-2023 to about two and a half billion today.',
        pauseAfter: 560,
        scene: P('chartJourney', 'c3-benji', {
          title: 'Franklin Templeton BENJI \u00b7 assets on-chain',
          source: 'Franklin Templeton disclosures \u00b7 RWA.xyz \u00b7 milestone-dated estimates',
          yFormat: 'usd',
          points: [
            [0, 125], [4, 160], [8, 240], [12, 365], [16, 470],
            [20, 590], [24, 690], [30, 1200], [38, 1900], [46, 2450],
          ],
          annotations: [
            { at: 0, label: '2021 \u00b7 first U.S. fund on a public chain', tone: 'gold', dy: -52 },
            { at: 12, label: 'mid-2023', tone: 'muted', dy: -40 },
            { at: 46, label: 'late 2026', tone: 'up', dy: -30 },
          ],
          xLabels: [
            { at: 0, label: '2021' },
            { at: 12, label: '2023' },
            { at: 24, label: '2024' },
            { at: 46, label: '2026', anchor: 'end' },
          ],
        }),
      },
      {
        vo:
          'Put the majors side by side and the shape of the market appears: BlackRock\u2019s BUIDL around two and a half billion. Franklin\u2019s two tokenized funds around the same. And the banks are not watching — JPMorgan\u2019s Kinexys payment rails already move on the order of two billion dollars a day.',
        pauseAfter: 560,
        scene: P('statCards', 'c3-majors', {
          sceneTitle: 'The majors, plainly',
          source: 'RWA.xyz \u00b7 Securitize \u00b7 Franklin Templeton \u00b7 JPMorgan Kinexys',
          cards: [
            { big: '$2B/day', label: 'Kinexys volume', tone: 'gold' },
            { big: '\u2248$2.5B', label: 'BENJI funds', tone: 'up' },
            { big: '\u2248$2.5B', label: 'BlackRock BUIDL', tone: 'gold' },
          ],
        }),
      },
      {
        vo:
          'Kinexys is the quiet one. JPMorgan rebuilt its internal settlement as programmable money: payment legs that execute instructions, not just move balances. In 2024 its fund-flow program began settling money-market-fund trades with BlackRock and Franklin Templeton intraday — the subscription and the payment landing together, T-plus-zero.',
        pauseAfter: 620,
        scene: P('kinexysFlow', 'c3-kinexys', {
          source: 'JPMorgan Kinexys \u00b7 fund-flow settlement program, 2024',
        }),
      },
      {
        vo:
          'And in May 2025, DTCC — the plumbing of Wall Street itself — ran a pilot with JPMorgan and major asset managers to use tokenized money-fund shares as variation margin. Collateral that posts in minutes instead of days. That is the institutional thesis in one sentence.',
        pauseAfter: 700,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('collateralPledge', 'c3-collateral', {
          source: 'DTCC \u00b7 collateral tokenization pilot \u00b7 May 2025',
        }),
      },
      {
        vo:
          'Settlement speed is not a tech demo. It is a balance-sheet feature: collateral that returns the same day can be posted again, and capital that stops idling starts earning.',
        pauseAfter: 760,
        voStyle: 'calm',
        scene: P('host', 'c3-feature', {
          stage: 'chartstand',
          gesture: 'heroExplain',
          headline: 'Speed is a\nbalance-sheet feature.',
          sub: 'Collateral that settles in minutes gets reused the same day.',
          kicker: 'LAYER TWO \u00b7 WHY IT PAYS',
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 04 | THE RISK LEDGER — what can break
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch4',
    title: 'The risk ledger',
    beats: [
      {
        vo:
          'Every new rail inherits every old risk — and mints a few of its own. Four belong on every institutional checklist before a single dollar moves.',
        pauseAfter: 560,
        scene: P('host', 'c4-intro', {
          stage: 'spot',
          expression: 'serious', gesture: 'present',
          entrance: 'walk',
          headline: 'New rails,\nnew failure modes.',
          sub: 'Four entries on the risk ledger \u2014 before the first dollar moves.',
          kicker: 'LAYER THREE \u00b7 THE RISK LEDGER',
        }),
      },
      {
        vo:
          'First: the oracle. The net asset value a tokenized share quotes on-chain is printed by a price feed. If that feed stalls, every transfer prices off a stale number — and the ledger cannot tell the difference between a quiet market and a broken clock.',
        pauseAfter: 600,
        scene: P('oracleTap', 'c4-oracle', {}),
      },
      {
        vo:
          'Second: the bridge. BUIDL lives on seven chains, which means value hops between them — and every hop runs across a bridge, an intermediary the prospectus does not mention. When bridges fail, they fail big: the Multichain exploit of July 2023 drained more than one hundred million dollars across its routes.',
        pauseAfter: 620,
        scene: P('bridgeGap', 'c4-bridge', {
          source: 'Multichain incident \u00b7 July 2023 \u00b7 \u2248$115M+ drained',
        }),
      },
      {
        vo:
          'Third: the keys. Whoever holds the signing keys controls the shares — not the account holder, the key holder. Hot keys move fast and leak fast. Cold keys are safe and slow. Multi-signature setups trade convenience for safety, and every one of them can freeze a position the way a lost signature freezes a wire.',
        pauseAfter: 640,
        scene: P('keyCustody', 'c4-keys', {}),
      },
      {
        vo:
          'And fourth — the upgrade key. Every smart contract has an owner who can change it. The industry\u2019s oldest lesson comes from November 2017: a wallet-library contract was upgraded without a working fallback, someone accidentally deleted it, and roughly one hundred fifty million dollars froze inside the contract. Permanently. No court, no password reset, no refund desk.',
        pauseAfter: 760,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('upgradeKey', 'c4-upgrade', {
          source: 'Parity multisig freeze \u00b7 November 2017 \u00b7 \u2248$150M+ frozen',
        }),
      },
      {
        vo: 'The word tokenized promises automation. It does not promise trustlessness.',
        pauseAfter: 820,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('bigText', 'c4-slam', {
          lines: ['TOKENIZED', '\u2260 TRUSTLESS.'],
        }),
      },
      {
        vo:
          'The oldest rules survive, too. Transfer speed is not redemption speed. BUIDL redeems through its transfer agent on the fund\u2019s own settlement schedule. Franklin\u2019s BENJI charges a twenty-five-basis-point fee if you exit within thirty days. The token moves at software speed; your exit moves at fund speed.',
        pauseAfter: 640,
        scene: P('redemptionGate', 'c4-redemption', {
          source: 'BlackRock/Securitize fund documents \u00b7 Franklin Templeton BENJI terms',
        }),
      },
      {
        vo:
          'And the round-the-clock market is not a deep market. On a Saturday night, the books are thin, spreads widen, and the net asset value still prints once a day. A token that trades twenty-four seven is not liquidity — it is a trading window.',
        pauseAfter: 780,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('chartJourney', 'c4-mirage', {
          title: 'The liquidity mirage \u00b7 illustrative',
          source: 'Illustrative spread behaviour \u00b7 thin weekend books',
          yFormat: 'bps',
          points: [
            [0, 6], [3, 7], [6, 6], [9, 8], [12, 7],
            [15, 9], [18, 12], [21, 26], [24, 41], [27, 33],
            [30, 22], [33, 14], [36, 9], [40, 6],
          ],
          annotations: [
            { at: 21, label: 'the weekend window', tone: 'down', dy: 52 },
            { at: 36, label: 'markets reopen', tone: 'up', dy: 66 },
          ],
          xLabels: [
            { at: 0, label: 'FRI AM' },
            { at: 15, label: 'FRI PM' },
            { at: 30, label: 'SUN PM' },
            { at: 40, label: 'MON', anchor: 'end' },
          ],
          peakBand: { from: 18, to: 28, label: 'thin books \u00b7 wide spreads' },
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 05 | CUSTODY AND THE LAW — who says you own it
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch5',
    title: 'Custody and the law',
    beats: [
      {
        vo:
          'If the chain is not the record, and the token is not the share — what is it? That question is being answered by regulators in real time, and the answers differ by jurisdiction.',
        pauseAfter: 620,
        scene: P('host', 'c5-lead', {
          stage: 'spot',
          gesture: 'think',
          headline: 'The token is a claim.\nThe register is the thing.',
          sub: 'Regulators are answering the ownership question \u2014 one regime at a time.',
          kicker: 'LAYER FOUR \u00b7 CUSTODY & THE LAW',
        }),
      },
      {
        vo:
          'In the United States, custody is the live file. The Office of the Comptroller clarified in March 2025 that national banks may custody digital assets. The Securities and Exchange Commission\u2019s qualified-custodian question for advisory assets remains under review — and the July 2025 launch of its Project Crypto named tokenization a priority.',
        pauseAfter: 620,
        scene: P('custodianMap', 'c5-custodian', {
          source: 'OCC Interpretive Letter 1180 \u00b7 Mar 2025 \u00b7 SEC Project Crypto \u00b7 Jul 2025',
        }),
      },
      {
        vo:
          'The legal answer underneath every regime is the same: the token mirrors an entry in the transfer agent\u2019s register. Your rights live in the fund documents — the prospectus, the subscription agreement, the operating rules of the transfer agent. If the mirror and the register ever disagree, the register wins.',
        pauseAfter: 660,
        scene: P('legalWrapper', 'c5-wrapper', {}),
      },
      {
        vo:
          'Around that common answer, the regimes diverge. The European Union runs MiCA and a DLT pilot regime for securities. Singapore\u2019s Project Guardian has piloted tokenized funds with global managers since 2022. Hong Kong\u2019s Ensemble project builds a settlement infrastructure around tokenized deposits. The United States is writing its rulebook in public.',
        pauseAfter: 640,
        scene: P('regimesTimeline', 'c5-regimes', {
          source: 'EU MiCA \u00b7 EU DLT Pilot Regime \u00b7 MAS Project Guardian \u00b7 HKMA Ensemble \u00b7 SEC',
        }),
      },
      {
        vo:
          'So ask counsel for two answers, in writing: what does the token give me, and what does the wrapper still hold? The second answer is the expensive one.',
        pauseAfter: 820,
        voStyle: 'quote',
        scene: P('quoteCard', 'c5-quote', {
          kicker: 'THE COUNSEL\u2019S TWO ANSWERS',
          lines: [
            'What does the token give me \u2014 and what does the wrapper still hold?',
          ],
          icon: 'shield',
        }),
      },
      {
        vo: 'The ledger moves. The law does not — at least, not at the same speed.',
        pauseAfter: 860,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('bigText', 'c5-slam', {
          lines: ['THE LEDGER MOVES.', 'THE LAW DOES NOT.'],
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 06 | THE STRESS TEST — one combined weekend
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch6',
    title: 'The combined weekend',
    beats: [
      {
        vo:
          'Here is the exercise this research earns. Not four comfortable, separate checks. One combined weekend, with everything misbehaving at once.',
        pauseAfter: 560,
        scene: P('weekendRun', 'c6-run', {}),
      },
      {
        vo:
          'Friday, 5:58 PM. A subscriber wants out. The net asset value printed at four. The price feed is stale. The bridge pauses for scheduled maintenance. Your signing device is in a safe, and the person who can open it is on a flight. It is now Sunday, and the token still says you own it.',
        pauseAfter: 760,
        voStyle: 'urgent',
        dropOut: true,
        scene: P('weekendRun', 'c6-run', {
          live: true,
        }),
      },
      {
        vo:
          'These are planning assumptions, not forecasts. Their purpose is to reveal which dependencies you never wrote down.',
        pauseAfter: 560,
        voStyle: 'calm',
        scene: P('host', 'c6-assumptions', {
          stage: 'spot',
          gesture: 'present',
          headline: 'Planning assumptions,\nnot forecasts.',
          sub: 'Stress the structure \u2014 the map of what depends on what.',
          kicker: 'THE COMBINED WEEKEND \u00b7 THE STRESS TEST',
        }),
      },
      {
        vo:
          'So keep the four questions. Who is the transfer agent of record — and what does it say when the chain disagrees? What happens to pricing if the oracle stalls for forty-eight hours? Who can sign, and who is the backup? And what is the redemption commitment while every market is closed?',
        pauseAfter: 860,
        voStyle: 'reveal',
        scene: P('playbookCard', 'c6-card', {
          questions: true,
        }),
      },
      {
        vo:
          'This is what fund-operations teams are for. Not complexity for its own sake — making sure the pieces hold together when the pieces stop cooperating.',
        pauseAfter: 560,
        scene: P('host', 'c6-team', {
          stage: 'spot',
          gesture: 'heroExplain',
          headline: 'The pieces\nhave to hold together.',
          sub: 'The value is coordination, not complexity.',
          kicker: 'THE COMBINED WEEKEND \u00b7 GOVERNANCE',
        }),
      },
      {
        vo:
          'And in the comments, without naming positions or amounts: which failure worries you most — the oracle, the bridge, the keys, or the redemption desk?',
        pauseAfter: 700,
        scene: P('commentPrompt', 'c6-comment', {
          question: 'Which failure worries you most?',
          sub: 'The oracle \u00b7 the bridge \u00b7 the keys \u00b7 or the redemption desk \u2014 without naming positions or amounts.',
        }),
      },
      {
        vo:
          'A tokenized fund is not a trust machine. It is a faster ledger on top of the same institutions — with a new risk ledger stapled to it. Speed is a feature. Trust is the product.',
        pauseAfter: 780,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('bigText', 'c6-thesis', {
          lines: ['SPEED IS A FEATURE.', 'TRUST IS THE PRODUCT.'],
        }),
      },
      {
        vo:
          'You cannot control where the rails go next. You can control whether you read the wrapper before the wire — whether you know who keeps the register, who prints the price, who holds the keys, and who honors the exit.',
        pauseAfter: 1000,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('host', 'c6-close', {
          stage: 'spot',
          gesture: 'heroPresent',
          headline: 'Read the wrapper\nbefore the wire.',
          sub: 'The register, the oracle, the keys, the exit \u2014 know all four.',
          kicker: 'THE INSTITUTIONAL PLAYBOOK \u00b7 THE CLOSE',
        }),
      },
      {
        vo: '',
        pauseAfter: 600,
        scene: P('endScreen', 'c6-end', {}),
      },
    ],
  },
];

// ── Upload kit metadata ───────────────────────────────────────────────────────
export const TITLE_OPTIONS = [
  'The Institutional Playbook for Tokenized Funds',
  'How BlackRock, Franklin Templeton and JPMorgan Actually Tokenized Funds',
  'Tokenized Funds: The Institutions\u2019 Playbook \u2014 and the Risks They Now Own',
];

export const DESCRIPTION_BODY =
  'A tokenized fund is the same legal creature your asset manager has always run \u2014 one prospectus, one NAV, one transfer agent. What changed is where the record of ownership lives and how fast it can move. This episode follows the institutions that rebuilt the plumbing: BlackRock\u2019s BUIDL (seven public chains, one register), Franklin Templeton\u2019s BENJI (from $125M in 2023 to \u2248$2.5B), JPMorgan\u2019s Kinexys programmable settlement ($2B/day), and DTCC\u2019s tokenized-collateral pilot.\n\nThen the risk ledger: the oracle, the bridge (Multichain, July 2023), the keys, the upgrade key (Parity, 2017), the liquidity mirage behind \u201c24/7\u201d markets, and the redemption rules the prospectus still owns. Finally: the custody question (OCC IL-1180, SEC Project Crypto), the register-vs-ledger legal answer, and one combined weekend stress test with four questions to keep.\n\nEvery number carries its source on screen.';

export const DESCRIPTION_TAIL =
  'Educational content only; not investment, legal or tax advice. Tokenized funds depend on fund documents, transfer-agent rules and applicable law \u2014 consult qualified professionals before subscribing. Sources and important qualifications are listed below.\n\nKey sources: RWA.xyz (Dec 2026) \u00b7 Securitize \u00b7 BlackRock BUIDL fund documents \u00b7 Franklin Templeton BENJI disclosures \u00b7 JPMorgan Kinexys \u00b7 DTCC (May 2025) \u00b7 OCC Interpretive Letter 1180 \u00b7 SEC Project Crypto \u00b7 EU MiCA & DLT Pilot Regime \u00b7 MAS Project Guardian \u00b7 HKMA Ensemble.\n\nSubscribe for measured, source-linked breakdowns of how institutional money actually works \u2192\n\n#Tokenization #TokenizedFunds #RWA';

export const KEY_SOURCES_LINE =
  'RWA.xyz (Dec 2026) \u00b7 Securitize \u00b7 BlackRock BUIDL \u00b7 Franklin Templeton BENJI \u00b7 JPMorgan Kinexys \u00b7 DTCC \u00b7 OCC Interpretive Letter 1180 \u00b7 SEC Project Crypto \u00b7 EU MiCA \u00b7 MAS Project Guardian \u00b7 HKMA Ensemble';

export const TAGS = [
  'tokenized funds', 'tokenization', 'RWA', 'real world assets', 'BUIDL',
  'BlackRock BUIDL', 'BENJI', 'Franklin Templeton', 'JPMorgan Kinexys',
  'DTCC', 'tokenized treasuries', 'atomic settlement', 'smart contract risk',
  'oracle risk', 'bridge risk', 'crypto custody', 'qualified custodian',
  'MiCA', 'Project Guardian', 'institutional crypto',
];

export const PINNED_COMMENT =
  'Without naming positions or amounts: which failure worries you most \u2014 the oracle, the bridge, the keys, or the redemption desk? If you run fund operations or treasury, what would you add to the four questions?\n\nFull source register with every figure used in this video: [link]';

export const NEXT_VIDEO_DEFAULT =
  'Why Stablecoins Are Eating the Treasury Market';

export const VIDEO_TITLE = 'The Institutional Playbook for Tokenized Funds';

export function totalBeats(): number {
  return SCRIPT.reduce((n, c) => n + c.beats.length, 0);
}

/** The first-upload cut — cold open + the money + plumbing + the stress test,
 *  built from the same beats. The default render is always the FULL script. */
export const FIRST_UPLOAD_CUT: ChapterSpec[] = [
  SCRIPT[0],                       // the cold open (the weekend hook + the $42B runway)
  {
    id: 'cut-money',
    title: 'The money',
    voiceKeyCi: 2,
    beats: [
      SCRIPT[2].beats[0],          // the design choices are the playbook
      SCRIPT[2].beats[2],          // the BENJI journey
      SCRIPT[2].beats[5],          // the DTCC collateral pilot
    ],
  },
  { ...SCRIPT[1], voiceKeyCi: 1 }, // the plumbing
  { ...SCRIPT[5], voiceKeyCi: 3 }, // the combined weekend
];
