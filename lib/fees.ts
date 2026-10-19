/**
 * Market-fee constants for every "what would this cost today" comparison on the
 * landing (problem cards, podcast stats, transparency chart).
 *
 * SINGLE SOURCE OF TRUTH — do not hard-code fee numbers in copy or components.
 *
 * Primary source (verified 2026-08-08): the cost-effectiveness analysis
 * "Isplativost — ZEF Wallet kao companion za zef.hr", nacrt 0.1, 2 July 2026,
 * by Zadruga za etično financiranje. Read it at
 * `~/git/zef/zef-novcanik-prototip/docs/compliance/isplativost-wallet.md`.
 *
 *  - card, Stripe EEA domestic: 1.5% + €0.25 per transaction (July 2026)
 *  - card, non-EEA / international: 3.25% + €0.25 (not currently shown in the
 *    comparison table, but recorded here so a future row doesn't invent a rate)
 *  - SEPA: fixed per-order SENDER fee at classic Croatian banks
 *    (ZABA, PBZ, Erste, OTP, HPB) — €0.25–0.40 per transaction
 *
 * NOTE on provenance: that document is another organisation's INTERNAL DRAFT and
 * is explicitly not financial or legal advice, so the landing describes the basis
 * in words but must NOT link to it. Neither lom.ff.hr nor zefw-prototip.domovina.ai
 * currently serves its text (both are SPA prototypes on older builds), so any
 * "source" link would be a dead end.
 *
 * NOTE on mpt.hr drift: `mpt-landing/src/lib/market-fees.ts` and its dictionaries
 * say the SEPA range is €0.25–0.45, while mpt.hr's own CLAUDE.md and the source
 * document both say €0.25–0.40. €0.40 is correct; mpt.hr needs the same fix.
 *
 * Creator-platform fee (Patreon) is separately sourced from the airKUNA SSOT
 * (`airkuna-web/docs/00-ssot-index.md` → Patreon Help Center, Aug 2025):
 * 10% platform fee for new creators, on top of payment processing.
 *
 * These are comparison inputs only — pinka itself charges the organiser €0.
 * The fixed component is what kills micropayments: on a €1 payment a Croatian
 * bank order costs ~40% and the card fee 26.5%.
 */

export const CARD_FEE_PCT = 0.015;
export const CARD_FEE_FIXED = 0.25;

/** Non-EEA / international cards — recorded for future use, not shown today. */
export const CARD_FEE_PCT_INTL = 0.0325;

export const SEPA_FEE_MIN = 0.25;
export const SEPA_FEE_MAX = 0.4;

/** Patreon platform fee for new creators (payment processing is on top). */
export const PLATFORM_FEE_PCT = 0.1;

/** Reference amounts used across the copy. */
export const MICRO_AMOUNT = 2;
export const REFERENCE_AMOUNT = 100;

/**
 * Amounts shown side by side in the transparency table. Spanning 1 → 100 €
 * is the whole point: the fixed component is invisible at €100 and brutal at
 * €1, which is exactly what the percentage-only framing hides.
 */
export const COMPARISON_AMOUNTS = [1, 2, 10, 100] as const;

/** Card-processor fee on a single payment (Stripe EEA domestic). */
export const cardFee = (amount: number) => amount * CARD_FEE_PCT + CARD_FEE_FIXED;

/** Upper-bound fixed order fee at a classic Croatian bank. */
export const sepaFeeMax = (_amount: number) => SEPA_FEE_MAX;

/** Share of `amount` left after a fee, as a percentage rounded to 1 decimal. */
export const retainedPct = (amount: number, fee: number) =>
  Math.round(((amount - fee) / amount) * 1000) / 10;

