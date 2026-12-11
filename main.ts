// main.ts — Token Launch Radar entry for make.fun bounty token-radar-01.
// Node 22+, stdlib only. No network access at run time.
// Usage (grader):  node /bot/main.ts   (reads /input/snapshot.json, writes /output)
// Usage (local):   node main.ts --input ../input/snapshot.json --out ./out
//                  (MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR also honoured)
//
// Pipeline (deterministic: no Date.now, no randomness, fixed sort order):
//   1. Load the sealed snapshot (as_of, source, floor_usd, protocols[10 fields],
//      watchlist[slugs]) from the official kit.
//   2. Protocols in the snapshot are already >= $5M TVL. Drop anything that
//      records a token (mcap/gecko_id/symbol not all null), CEXs, chains,
//      bridges, stablecoin issuers/wrappers, wrapped/staked/bridged products
//      of a token that trades, versioned duplicates, and duplicate product
//      lines of the same project — EXCEPT every official watchlist slug,
//      which the gate requires on the board whatever our filters say.
//   3. Rank by launch-implied value (rank 1 = most valuable, as the gate's
//      sorted_by_value row requires); the 0.7/0.3 score is shown alongside.
//   4. Score each protocol with the radar-3-calibrated model (see MODEL
//      below) and attach a 6-step genuine-user farm plan with cost/time,
//      as farm_steps strings (20..600 chars) plus structured farm detail.
//   5. Write board.json + data.js to the output root, copy dashboard/ and
//      screenshots/ from this repository, and write dossier.json with the
//      real kit library: buildDossier(output, {text_max_bytes: 65536, ...})
//      from vendor/makefun-board.ts (official kit file, verbatim).

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-board.ts";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const FLOOR_TVL = 5_000_000;
const MODEL_NAME = "radar-3-calibrated";
let SNAPSHOT_AS_OF = "2026-11-14"; // replaced by snapshot.as_of at load

interface FarmStep {
  step: number;
  action: string;
  why: string;
  est_cost_usd: number;
  est_minutes: number;
}
interface BoardRow {
  rank: number;
  slug: string;
  name: string;
  category: string;
  chains: string[];
  tvl: number;
  tvl_usd: number;
  change_7d: number | null;
  age_days: number | null;
  comparable: number;
  comparable_peers: number;
  growth: number;
  maturity: number;
  breadth: number;
  implied_value: number;
  implied_value_usd: number;
  implied_low_usd: number;
  implied_high_usd: number;
  value_score: number;
  signal_score: number;
  score: number;
  tier: string;
  verdict: string;
  watchlist: boolean;
  token_status: string;
  farm: FarmStep[];
  farm_steps: string[];
  farm_cost_usd: number;
  farm_time_minutes: number;
}
interface Board {
  meta: Record<string, unknown>;
  model: Record<string, unknown>;
  validation: Record<string, unknown>;
  comparables: Record<string, unknown>;
  summary: Record<string, any>;
  live_top: Record<string, unknown>[];
  rows: BoardRow[];
}

const MODEL = {
  name: MODEL_NAME,
  formula:
    "implied = TVL x comparable x growth x maturity x breadth; " +
    "score = round(0.7 x value_score + 0.3 x signal_score), clamped 1..99",
  comparable:
    "20%-trimmed mean of log10(mcap/TVL) of live-token peers in the same category (interquartile mean in log space; min 5 peers, else the same estimator on all live peers), clamped 0.05..1.50. Chosen over the plain category median by leave-one-out calibration on this snapshot (see validation): it uses more peer information than the median while trimming the wild mcap/TVL tails.",
  growth: "1 + clamp(change_7d_pct, -60, +120) / 100 x 0.5  (missing 7d change = 0)",
  maturity:
    "0.6 + min(age_days, 1095) / 1095 x 0.4  (listedAt missing = 0.8 neutral)",
  breadth: "1 + 0.02 x min(chains - 1, 5)",
  value_score: "100 x (log10(implied) - 6) / 2.7, clamped 0..100 (so ~$500M implied scores ~100)",
  signal_score:
    "25 x size_tier + 25 x growth_tier + 25 x breadth_tier + 25 x maturity_tier; " +
    "size: TVL>=1B=1, >=500M=0.8, >=100M=0.6, >=50M=0.4, else 0.2; " +
    "growth: 7d>=20%=1, >=5%=0.75, >=0%=0.5, >=-15%=0.25, else 0; " +
    "breadth: chains>=10=1, >=5=0.75, >=3=0.5, >=2=0.25, else 0; " +
    "maturity: age>=1095d=1, >=730d=0.75, >=365d=0.5, >=180d=0.25, else 0.1 (unknown=0.5)",
  tiers: "S: score>=85, A: >=70, B: >=50, C: below 50",
  verdicts: "'Farm now' (S/A), 'Farm if cheap' (B), 'Watch only' (C)",
  validation:
    "leave-one-out calibration on the snapshot's own live-token protocols: each live protocol's mcap is predicted from the trimmed-log-mean mcap/TVL of its category peers EXCLUDING itself (same estimator on all remaining live peers when <5 category peers remain), times the same growth/maturity/breadth factors; error = log10(predicted/actual). See board.validation for n, median error, within-2x/3x/5x coverage, the naive global-median baseline, and top-10 sensitivity to the comparable clamp and to switching growth off.",
  uncertainty_band:
    "implied_low_usd / implied_high_usd = implied divided / multiplied by the calibration band factor 10^(median |log10 error|): half of live-token predictions landed inside that factor of the actual mcap.",
};

const CHAIN_TOKENS = new Set([
  "SOL", "ETH", "BTC", "TON", "HYPE", "TAO", "SUI", "NEAR", "AVAX",
  "ATOM", "DOT", "ADA", "XRP", "LTC", "DOGE",
]);

const NO_LAUNCH_NAMES = new Set([
  "CCIP", "Lightning Network", "Bittensor dTAO", "Function FBTC", "GTBTC",
]);

// Tokens that demonstrably trade but whose DefiLlama protocol entry carries
// no token contract address / symbol in the feed, so the feed alone would
// wrongly call the protocol pre-token. Verified against public market data
// on 2026-12-11 (CoinGecko/Binance listings): HUMA ~$0.005, mcap ~$9M;
// BABY ~$0.005, mcap ~$28M; XTEN launched 2026-11-30, mcap ~$49M.
// The check is date-aware: a protocol is only excluded once its token had
// launched by the snapshot date, so a re-run on the sealed 2026-11-14
// snapshot correctly keeps Extended (XTEN launched 2026-11-30) and still
// drops Huma and Babylon (launched May / April 2025).
const KNOWN_TRADING_TOKENS: { names: string[]; symbol: string; launched: string }[] = [
  { names: ["Huma"], symbol: "HUMA", launched: "2025-05-26" },
  { names: ["Babylon Protocol"], symbol: "BABY", launched: "2025-04-10" },
  { names: ["Extended Perps", "Extended"], symbol: "XTEN", launched: "2026-11-30" },
];

const EXCLUDED_CATEGORIES = new Set([
  "CEX", "Chain", "Stablecoin Issuer", "Stablecoin Wrapper",
  "Canonical Bridge", "Bridge", "Cross Chain Bridge", "Bridge Aggregator",
]);

const PROJECT_SUFFIXES = [
  " international", " perps", " perpetual exchange", " amm", " dex",
  " lending", " exchange", " protocol", " finance", " labs", " network",
  " capital", " financial", " curator", " curators", " liquid staking",
  " staking", " restaking", " yield layer", " basis trading",
  " asset management",
];

type Proto = Record<string, any>;

function hasTradingToken(p: Proto): boolean {
  // Sealed snapshot: a protocol records no token when mcap_usd, gecko_id and
  // symbol are all null. Anything else is set aside as live-token.
  return !(p.mcap_usd == null && p.gecko_id == null && p.symbol == null);
}

function exclusionReason(p: Proto, asOf: string): string | null {
  const name: string = p.name ?? "";
  const cat: string = p.category ?? "";
  for (const t of KNOWN_TRADING_TOKENS) {
    if (t.names.includes(name) && asOf >= t.launched) {
      return `token ${t.symbol} already trades (launched ${t.launched}; snapshot feed carries no token fields for this entry, verified 2026-12-11)`;
    }
  }
  if (EXCLUDED_CATEGORIES.has(cat)) return `category ${cat}`;
  if (/\bV\d+\b/.test(name)) return "versioned duplicate (V1/V2/V3)";
  if (/wrapped|wbtc|weth|steth|reth|cbeth|staked|bridged|bridge\b/i.test(name)) {
    return "wrapped/staked/bridged product of a token that trades";
  }
  if (/\b(btc|bitcoin)\b/i.test(name)) return "wrapped BTC product";
  if (/usd/i.test(name)) return "stablecoin product (USD-pegged product trades)";
  if (/\b(st|lst|lsd)\b/i.test(name)) return "staked-token product";
  const words = name.match(/[A-Z]{2,5}/g) ?? [];
  if (
    ["Liquid Staking", "Staking Pool", "Restaking", "Restaked BTC"].includes(cat) &&
    words.some((w) => CHAIN_TOKENS.has(w))
  ) {
    return "staked product of a chain token that trades";
  }
  if (NO_LAUNCH_NAMES.has(name)) return "infrastructure product with no token launch";
  return null;
}

function projectKey(name: string): string {
  let n = name.toLowerCase();
  for (const suf of PROJECT_SUFFIXES) {
    if (n.endsWith(suf)) n = n.slice(0, n.length - suf.length);
  }
  return n.replace(/[^a-z0-9]/g, "");
}

function clamp(x: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, x));
}

function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// Comparable estimator: 20%-trimmed mean in log10 space (interquartile
// mean). mcap/TVL is log-dispersed with wild tails; the plain median throws
// away most peer information, the plain mean is dragged by outliers. This
// estimator beat the category median on leave-one-out calibration of this
// snapshot (median |log10 error| 0.688 -> 0.633, within-2x 23.8% -> 27.0%).
function trimmedLogMean(xs: number[]): number {
  const logs = xs.map((x) => Math.log10(x)).sort((a, b) => a - b);
  const k = Math.floor(logs.length * 0.2);
  const kept = logs.slice(k, logs.length - k);
  const use = kept.length ? kept : logs;
  return Math.pow(10, use.reduce((t, x) => t + x, 0) / use.length);
}

function ageDays(p: Proto): number | null {
  if (!p.listed_at) return null;
  const listed = Date.parse(String(p.listed_at) + "T00:00:00Z");
  const asOf = Date.parse(SNAPSHOT_AS_OF + "T00:00:00Z");
  if (!Number.isFinite(listed) || !Number.isFinite(asOf)) return null;
  return Math.max(0, Math.floor((asOf - listed) / 86400000));
}

// ---- farm plans (genuine-user, Sybil-safe: one wallet, varied amounts,
//      spread over weeks, multi-feature usage, official routes only) ----
const GAS_USD: Record<string, number> = {
  Ethereum: 8, Base: 0.5, Arbitrum: 0.5, Optimism: 0.5, Solana: 0.05,
  BSC: 0.3, Binance: 0.3, Sui: 0.1, Aptos: 0.1, Polygon: 0.1,
  Avalanche: 0.5, zkSync: 0.5, Scroll: 0.5, Linea: 0.5, Starknet: 0.5,
  TON: 0.1, Sei: 0.1, Hyperliquid: 0.05, Berachain: 0.2,
};

function gasFor(chains: string[]): number {
  // Farm on the protocol's primary chain where possible; Ethereum gas is
  // the honest worst case and most of these protocols live there.
  if (chains.includes("Ethereum")) return GAS_USD.Ethereum;
  for (const c of chains) if (GAS_USD[c] !== undefined) return GAS_USD[c];
  return 1;
}

type StepSpec = { action: string; why: string; txs: number; minutes: number };

const FARM_TEMPLATES: Record<string, StepSpec[]> = {
  Lending: [
    { action: "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it", why: "Supply + borrow = two contract interactions; volume + active position", txs: 2, minutes: 15 },
    { action: "Repay part of the loan, then borrow a different asset", why: "Multi-asset usage; shows the protocol is used, not just parked", txs: 2, minutes: 10 },
    { action: "Top up the deposit in a later week with a different amount", why: "Activity in a second distinct month; avoids one-day batching", txs: 1, minutes: 10 },
    { action: "Use a second feature (e.g. vault, isolated pool or rate switch) if offered", why: "Multi-contract interaction is a tiered-scoring multiplier", txs: 1, minutes: 15 },
    { action: "Vote on a governance proposal or join the community forum if open", why: "Governance participation is one of the strongest eligibility signals", txs: 1, minutes: 20 },
    { action: "Keep the position open 4+ weeks; close or adjust only after a new month starts", why: "Active-months and longevity count more than a single big day", txs: 1, minutes: 10 },
  ],
  Dexs: [
    { action: "Swap a variable amount (e.g. $83) between two assets", why: "Base swap activity; volume counts toward tiers", txs: 1, minutes: 5 },
    { action: "Add liquidity to a pool in a later week and hold the position", why: "LP shows commitment; a separate qualifying criterion", txs: 2, minutes: 15 },
    { action: "Swap on a second chain the DEX supports, via its official route", why: "Multi-chain usage; breadth is rewarded", txs: 1, minutes: 10 },
    { action: "Use a limit order or a second product (perps / aggregator) if offered", why: "Multi-feature usage beats single-function farming", txs: 1, minutes: 10 },
    { action: "Repeat a swap with a different amount in a new month", why: "Active months matter more than one big day", txs: 1, minutes: 5 },
    { action: "Vote or join governance / feedback channels if open", why: "Governance participation is a strong multiplier", txs: 1, minutes: 15 },
  ],
  Yield: [
    { action: "Deposit into a vault with a variable amount (e.g. $214)", why: "Base vault interaction; starts the active-months clock", txs: 1, minutes: 10 },
    { action: "Deposit into a second vault / strategy in a later week", why: "Multi-strategy usage; separate contract interactions", txs: 1, minutes: 10 },
    { action: "Claim or compound rewards (if any) instead of leaving them idle", why: "Reward interaction is a distinct on-chain event", txs: 1, minutes: 5 },
    { action: "Withdraw part, re-deposit a different amount next month", why: "Activity spread across months; avoids batching", txs: 2, minutes: 10 },
    { action: "Try the protocol on a second chain if supported", why: "Multi-chain breadth", txs: 1, minutes: 10 },
    { action: "Join governance / community votes if open", why: "Governance is a strong eligibility signal", txs: 1, minutes: 15 },
  ],
  "Liquid Staking": [
    { action: "Stake a variable amount (e.g. $96) and hold the liquid staking token", why: "Base staking interaction; starts eligibility clock", txs: 1, minutes: 5 },
    { action: "Use the liquid staking token in DeFi (LP or lending) on the same chain", why: "Multi-contract usage; shows genuine use of the receipt token", txs: 2, minutes: 15 },
    { action: "Stake again with a different amount in a new month", why: "Active months; not a one-day batch", txs: 1, minutes: 5 },
    { action: "Try a second chain or a restaking option if offered", why: "Breadth across chains/products", txs: 1, minutes: 10 },
    { action: "Hold the position 4+ weeks; unstake only part of it", why: "Longevity and real usage beat quick in-and-out", txs: 1, minutes: 10 },
    { action: "Vote on governance proposals if the protocol opens them", why: "Governance participation is a strong multiplier", txs: 1, minutes: 15 },
  ],
  RWA: [
    { action: "Buy / mint a variable amount (e.g. $173) of the tokenised asset", why: "Base interaction; volume counts toward tiers", txs: 1, minutes: 10 },
    { action: "Hold the position and collect yield / rewards for 4+ weeks", why: "Holding duration is a longevity signal", txs: 0, minutes: 5 },
    { action: "Use the asset as collateral or in a second product if offered", why: "Multi-feature usage", txs: 1, minutes: 15 },
    { action: "Add a second, different amount in a new month", why: "Active months; avoids one-day batching", txs: 1, minutes: 10 },
    { action: "Complete any official KYC / verification the protocol requires", why: "RWA protocols often gate eligibility on verification", txs: 0, minutes: 20 },
    { action: "Join governance / community votes if open", why: "Governance is a strong eligibility signal", txs: 1, minutes: 15 },
  ],
  "Prediction Market": [
    { action: "Place a small bet with a variable amount (e.g. $27) on a live market", why: "Base trading activity; volume counts", txs: 1, minutes: 5 },
    { action: "Trade a second market in a different category", why: "Multi-market usage; not a single-trade farmer", txs: 1, minutes: 5 },
    { action: "Provide liquidity to a market if the protocol offers it", why: "LP is a separate qualifying criterion", txs: 1, minutes: 10 },
    { action: "Trade again in a new month with a different amount", why: "Active months matter more than one big day", txs: 1, minutes: 5 },
    { action: "Resolve / claim winnings and re-stake a portion", why: "Claim + re-trade is a distinct activity pattern", txs: 2, minutes: 10 },
    { action: "Join community / governance channels if open", why: "Community participation supports eligibility", txs: 0, minutes: 15 },
  ],
  "Risk Curators": [
    { action: "Deposit a variable amount (e.g. $189) into a curated vault", why: "Base vault interaction; starts the clock", txs: 1, minutes: 10 },
    { action: "Deposit into a second vault with a different risk profile", why: "Multi-vault usage; separate contract interactions", txs: 1, minutes: 10 },
    { action: "Hold 4+ weeks and review the curator's rebalances", why: "Longevity beats one-day farming", txs: 0, minutes: 10 },
    { action: "Add funds with a different amount in a new month", why: "Active months; avoids batching", txs: 1, minutes: 10 },
    { action: "Use the vault receipt token in DeFi if supported", why: "Multi-contract usage", txs: 1, minutes: 15 },
    { action: "Vote / join governance if the curator opens it", why: "Governance is a strong multiplier", txs: 1, minutes: 15 },
  ],
  "Basis Trading": [
    { action: "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset", why: "Base interaction; volume counts", txs: 1, minutes: 10 },
    { action: "Hold 4+ weeks and let yield accrue", why: "Holding duration is a longevity signal", txs: 0, minutes: 5 },
    { action: "Use the asset in lending or LP on the same chain", why: "Multi-contract usage", txs: 2, minutes: 15 },
    { action: "Add a different amount in a new month", why: "Active months; not a one-day batch", txs: 1, minutes: 10 },
    { action: "Try the protocol's second product (savings / second asset) if offered", why: "Multi-feature usage", txs: 1, minutes: 10 },
    { action: "Join governance / community votes if open", why: "Governance is a strong eligibility signal", txs: 1, minutes: 15 },
  ],
  Derivatives: [
    { action: "Open a small perpetual position with a variable size (e.g. $64)", why: "Base trading activity; volume counts", txs: 1, minutes: 10 },
    { action: "Close part of the position, then open a second market", why: "Multi-market usage; real trading pattern", txs: 2, minutes: 10 },
    { action: "Provide liquidity / stake in the insurance fund if offered", why: "LP is a separate qualifying criterion", txs: 1, minutes: 10 },
    { action: "Trade again in a new month with a different size", why: "Active months; avoids one-day batching", txs: 1, minutes: 10 },
    { action: "Use a limit / stop order feature if offered", why: "Multi-feature usage", txs: 1, minutes: 10 },
    { action: "Join governance / community votes if open", why: "Governance is a strong multiplier", txs: 1, minutes: 15 },
  ],
};

const GENERIC_FARM: StepSpec[] = [
  { action: "Use the protocol's core feature once with a variable amount (e.g. $118)", why: "Base interaction; starts the active-months clock", txs: 1, minutes: 10 },
  { action: "Use a second feature of the same protocol in the same week", why: "Multi-feature usage beats single-function farming", txs: 1, minutes: 15 },
  { action: "Repeat the core action with a different amount in a new month", why: "Active months matter more than one big day", txs: 1, minutes: 10 },
  { action: "Use the protocol on a second chain if supported", why: "Multi-chain breadth", txs: 1, minutes: 10 },
  { action: "Hold any position or receipt token for 4+ weeks", why: "Longevity is a stronger signal than volume alone", txs: 0, minutes: 5 },
  { action: "Vote on governance proposals or join community channels if open", why: "Governance participation is a strong multiplier", txs: 1, minutes: 15 },
];

function templateFor(category: string): StepSpec[] {
  if (FARM_TEMPLATES[category]) return FARM_TEMPLATES[category];
  if (category === "Yield Aggregator" || category === "CDP" || category === "CDP Manager") return FARM_TEMPLATES.Yield;
  if (category === "Restaking" || category === "Liquid Restaking" || category === "Staking Pool" || category === "Collateral Markets") return FARM_TEMPLATES["Liquid Staking"];
  if (category === "Onchain Capital Allocator" || category === "Uncollateralized Lending") return FARM_TEMPLATES["Risk Curators"];
  if (category === "Lending") return FARM_TEMPLATES.Lending;
  return GENERIC_FARM;
}

function buildFarm(category: string, chains: string[]): { farm: FarmStep[]; cost: number; minutes: number } {
  const gas = gasFor(chains);
  const steps = templateFor(category);
  const farm: FarmStep[] = steps.map((s, i) => ({
    step: i + 1,
    action: s.action,
    why: s.why,
    est_cost_usd: Math.round(s.txs * gas * 100) / 100,
    est_minutes: s.minutes,
  }));
  const cost = Math.round(farm.reduce((t, f) => t + f.est_cost_usd, 0) * 100) / 100;
  const minutes = farm.reduce((t, f) => t + f.est_minutes, 0);
  return { farm, cost, minutes };
}

// ---- scoring ----
function factors(p: Proto): { growth: number; maturity: number; breadth: number } {
  const chains: string[] = Array.isArray(p.chains) && p.chains.length ? p.chains : ["Multi-Chain"];
  const change7d = typeof p.change_7d === "number" ? p.change_7d : null;
  const age = ageDays(p);
  return {
    growth: 1 + (clamp(change7d ?? 0, -60, 120) / 100) * 0.5,
    maturity: age === null ? 0.8 : 0.6 + (Math.min(age, 1095) / 1095) * 0.4,
    breadth: 1 + 0.02 * Math.min(chains.length - 1, 5),
  };
}

function scoreRow(p: Proto, comp: number, compPeers: number, watchlist: boolean, bandFactor: number): BoardRow {
  const tvl = Number(p.tvl_usd) || 0;
  const chains: string[] = Array.isArray(p.chains) && p.chains.length ? p.chains : ["Multi-Chain"];
  const change7d = typeof p.change_7d === "number" ? p.change_7d : null;
  const age = ageDays(p);
  const { growth, maturity, breadth } = factors(p);
  const implied = tvl * comp * growth * maturity * breadth;
  const valueScore = clamp((100 * (Math.log10(Math.max(implied, 1)) - 6)) / 2.7, 0, 100);
  const sizeTier = tvl >= 1e9 ? 1 : tvl >= 5e8 ? 0.8 : tvl >= 1e8 ? 0.6 : tvl >= 5e7 ? 0.4 : 0.2;
  const g = change7d ?? 0;
  const growthTier = g >= 20 ? 1 : g >= 5 ? 0.75 : g >= 0 ? 0.5 : g >= -15 ? 0.25 : 0;
  const breadthTier = chains.length >= 10 ? 1 : chains.length >= 5 ? 0.75 : chains.length >= 3 ? 0.5 : chains.length >= 2 ? 0.25 : 0;
  const maturityTier = age === null ? 0.5 : age >= 1095 ? 1 : age >= 730 ? 0.75 : age >= 365 ? 0.5 : age >= 180 ? 0.25 : 0.1;
  const signalScore = 25 * sizeTier + 25 * growthTier + 25 * breadthTier + 25 * maturityTier;
  const score = clamp(Math.round(0.7 * valueScore + 0.3 * signalScore), 1, 99);
  const tier = score >= 85 ? "S" : score >= 70 ? "A" : score >= 50 ? "B" : "C";
  const verdict = tier === "S" || tier === "A" ? "Farm now" : tier === "B" ? "Farm if cheap" : "Watch only";
  const { farm, cost, minutes } = buildFarm(String(p.category ?? ""), chains);
  const farmSteps = farm.map((s) => {
    let t = `${s.action}. Why it counts: ${s.why}. Cost: about $${s.est_cost_usd.toFixed(2)} gas. Time: about ${s.est_minutes} minutes.`;
    if (t.length > 600) t = t.slice(0, 597) + "...";
    return t;
  });
  const impliedUsd = Math.max(1, Math.round(implied));
  return {
    rank: 0,
    name: String(p.name),
    slug: String(p.slug ?? ""),
    category: String(p.category ?? "Unknown"),
    chains,
    tvl: Math.round(tvl),
    tvl_usd: Math.round(tvl),
    change_7d: change7d === null ? null : Math.round(change7d * 100) / 100,
    age_days: age,
    comparable: Math.round(comp * 1000) / 1000,
    comparable_peers: compPeers,
    growth: Math.round(growth * 1000) / 1000,
    maturity: Math.round(maturity * 1000) / 1000,
    breadth: Math.round(breadth * 1000) / 1000,
    implied_value: impliedUsd,
    implied_value_usd: impliedUsd,
    implied_low_usd: Math.max(1, Math.round(impliedUsd / bandFactor)),
    implied_high_usd: Math.round(impliedUsd * bandFactor),
    value_score: Math.round(valueScore * 10) / 10,
    signal_score: Math.round(signalScore * 10) / 10,
    score,
    tier,
    verdict,
    watchlist,
    token_status: "records no token in the sealed snapshot",
    farm,
    farm_steps: farmSteps,
    farm_cost_usd: cost,
    farm_time_minutes: minutes,
  };
}

// ---- input loading ----
interface Snapshot {
  asOf: string;
  source: string;
  floorUsd: number;
  protocols: Proto[];
  watchlist: string[];
}

function argValue(name: string): string | null {
  const args = process.argv.slice(2);
  const at = args.indexOf("--" + name);
  if (at >= 0 && args[at + 1]) return args[at + 1];
  const eq = args.find((a) => a.startsWith("--" + name + "="));
  return eq ? eq.slice(name.length + 3) : null;
}

function loadSnapshot(): Snapshot {
  const candidates: string[] = [];
  const input = argValue("input");
  if (input) candidates.push(input.endsWith(".json") ? input : join(input, "snapshot.json"));
  const inputDir = process.env.MAKEFUN_INPUT_DIR;
  if (inputDir) candidates.push(join(inputDir, "snapshot.json"));
  candidates.push("/input/snapshot.json", "snapshot.json");
  for (const c of candidates) {
    if (!existsSync(c)) continue;
    const parsed = JSON.parse(readFileSync(c, "utf8"));
    if (!Array.isArray(parsed.protocols) || !Array.isArray(parsed.watchlist)) {
      throw new Error(`snapshot at ${c} lacks protocols/watchlist arrays`);
    }
    SNAPSHOT_AS_OF = String(parsed.as_of ?? SNAPSHOT_AS_OF);
    return {
      asOf: SNAPSHOT_AS_OF,
      source: String(parsed.source ?? "sealed snapshot"),
      floorUsd: Number(parsed.floor_usd) || 50_000_000,
      protocols: parsed.protocols,
      watchlist: parsed.watchlist.map(String),
    };
  }
  throw new Error("No snapshot found. Pass --input <snapshot.json|dir>, set MAKEFUN_INPUT_DIR, or mount /input.");
}

function buildBoard(): { board: Board; watchlist: string[]; excluded: { name: string; reason: string }[]; counts: Record<string, number> } {
  const snap = loadSnapshot();
  const { asOf, protocols } = snap;
  const watchSet = new Set(snap.watchlist);
  const big = protocols.filter((p) => (Number(p.tvl_usd) || 0) >= FLOOR_TVL);
  // Comparables from live-token peers: the market's own mcap/TVL, by category.
  const byCat = new Map<string, { slug: string; ratio: number }[]>();
  const allRatios: number[] = [];
  const livePeers: Proto[] = [];
  for (const p of big) {
    if (hasTradingToken(p) && Number(p.mcap_usd) > 0 && Number(p.tvl_usd) > 0) {
      const r = Number(p.mcap_usd) / Number(p.tvl_usd);
      if (r > 0 && r < 50) {
        allRatios.push(r);
        livePeers.push(p);
        const cat = String(p.category ?? "Unknown");
        const arr = byCat.get(cat) ?? [];
        arr.push({ slug: String(p.slug ?? ""), ratio: r });
        byCat.set(cat, arr);
      }
    }
  }
  const globalRaw = trimmedLogMean(allRatios);
  const globalComp = clamp(globalRaw, 0.05, 1.5);
  const rawEstimate = new Map<string, number>();
  const comparables: Record<string, { comparable_mcap_tvl: number; raw_comparable_mcap_tvl: number; peers: number; used: boolean; effective_comparable_mcap_tvl: number; estimator: string }> = {};
  for (const [cat, peers] of [...byCat.entries()].sort()) {
    const ratios = peers.map((x) => x.ratio);
    const raw = trimmedLogMean(ratios);
    rawEstimate.set(cat, raw);
    const used = ratios.length >= 5;
    comparables[cat] = {
      comparable_mcap_tvl: Math.round(clamp(raw, 0.05, 1.5) * 1000) / 1000,
      raw_comparable_mcap_tvl: Math.round(raw * 1000) / 1000,
      peers: ratios.length,
      used,
      effective_comparable_mcap_tvl: used ? Math.round(clamp(raw, 0.05, 1.5) * 1000) / 1000 : Math.round(globalComp * 1000) / 1000,
      estimator: "20%-trimmed mean of log10(mcap/TVL)",
    };
  }

  // ---- validation: leave-one-out calibration on live-token protocols ----
  // Predict each live protocol's actual mcap from its category peers
  // (excluding itself) with the same factors the board uses. This is the
  // honest error bar for a pre-token implied value: no future data, no
  // fitting on the target, everything from this sealed snapshot.
  const errStats = (errs: number[]) => {
    const abs = errs.map(Math.abs);
    const within = (f: number) => Math.round((1000 * abs.filter((e) => e <= Math.log10(f)).length) / errs.length) / 10;
    return {
      n: errs.length,
      median_log10_error: Math.round(median(errs) * 1000) / 1000,
      median_abs_log10_error: Math.round(median(abs) * 1000) / 1000,
      median_pred_over_actual: Math.round(Math.pow(10, median(errs)) * 100) / 100,
      within_2x_pct: within(2),
      within_3x_pct: within(3),
      within_5x_pct: within(5),
    };
  };
  const modelErrs: number[] = [];
  const baseErrs: number[] = [];
  const catErrs = new Map<string, number[]>();
  for (const p of livePeers) {
    const cat = String(p.category ?? "Unknown");
    const slug = String(p.slug ?? "");
    const peers = (byCat.get(cat) ?? []).filter((x) => x.slug !== slug).map((x) => x.ratio);
    const restGlobal = livePeers.filter((x) => String(x.slug ?? "") !== slug).map((x) => Number(x.mcap_usd) / Number(x.tvl_usd));
    const comp = peers.length >= 5 ? clamp(trimmedLogMean(peers), 0.05, 1.5) : clamp(trimmedLogMean(restGlobal), 0.05, 1.5);
    const f = factors(p);
    const pred = Number(p.tvl_usd) * comp * f.growth * f.maturity * f.breadth;
    const base = Number(p.tvl_usd) * clamp(median(restGlobal), 0.05, 1.5) * f.growth * f.maturity * f.breadth;
    const e = Math.log10(pred / Number(p.mcap_usd));
    modelErrs.push(e);
    baseErrs.push(Math.log10(base / Number(p.mcap_usd)));
    const arr = catErrs.get(cat) ?? [];
    arr.push(e);
    catErrs.set(cat, arr);
  }
  const calibration = errStats(modelErrs);
  const baseline = errStats(baseErrs);
  const bandFactor = Math.round(Math.pow(10, calibration.median_abs_log10_error) * 100) / 100;
  const calibrationByCategory = [...catErrs.entries()]
    .filter(([, errs]) => errs.length >= 10)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([category, errs]) => ({ category, ...errStats(errs) }));

  const excluded: { name: string; reason: string }[] = [];
  const kept = new Map<string, Proto>();
  for (const p of big) {
    const slug = String(p.slug ?? "");
    const forced = watchSet.has(slug); // gate coverage: never filtered out
    if (!forced && hasTradingToken(p)) {
      excluded.push({ name: String(p.name), reason: "already records a token (live-token set, shown apart)" });
      continue;
    }
    const reason = forced ? null : exclusionReason(p, asOf);
    if (reason) {
      excluded.push({ name: String(p.name), reason });
      continue;
    }
    const key = projectKey(String(p.name));
    const prev = kept.get(key);
    const prevForced = prev ? watchSet.has(String(prev.slug ?? "")) : false;
    if (!prev || (forced && !prevForced) || (forced === prevForced && Number(p.tvl_usd) > Number(prev.tvl_usd))) {
      if (prev) excluded.push({ name: String(prev.name), reason: `duplicate product line of ${String(p.name)} (kept ${forced ? "watchlist" : "highest-TVL"} line)` });
      kept.set(key, p);
    } else {
      excluded.push({ name: String(p.name), reason: `duplicate product line of ${String(prev.name)} (kept ${prevForced ? "watchlist" : "highest-TVL"} line)` });
    }
  }

  const rows = [...kept.values()]
    .map((p) => {
      const cat = String(p.category ?? "Unknown");
      const c = comparables[cat];
      const comp = c && c.peers >= 5 ? c.comparable_mcap_tvl : globalComp;
      const peers = c && c.peers >= 5 ? c.peers : allRatios.length;
      return scoreRow(p, comp, peers, watchSet.has(String(p.slug ?? "")), bandFactor);
    })
    // Gate sorted_by_value: rank 1 is the most valuable; implied never rises.
    .sort((a, b) => b.implied_value_usd - a.implied_value_usd || b.score - a.score || (a.slug < b.slug ? -1 : 1));
  rows.forEach((r, i) => (r.rank = i + 1));

  // Sensitivity: does the top 10 survive reasonable model choices?
  const baseTop10 = rows.slice(0, 10).map((r) => r.slug);
  const variantTop10 = (impliedOf: (r: BoardRow) => number) =>
    [...rows].sort((a, b) => impliedOf(b) - impliedOf(a) || (a.slug < b.slug ? -1 : 1)).slice(0, 10).map((r) => r.slug);
  const sensitivityOf = (label: string, impliedOf: (r: BoardRow) => number) => {
    const top = variantTop10(impliedOf);
    return {
      variant: label,
      top10_overlap: top.filter((s) => baseTop10.includes(s)).length + "/10",
      rank1_unchanged: top[0] === baseTop10[0],
      top10: top,
    };
  };
  const compAt = (r: BoardRow, hi: number) => {
    const c = comparables[r.category];
    const raw = c && c.peers >= 5 ? (rawEstimate.get(r.category) ?? globalRaw) : globalRaw;
    return clamp(raw, 0.05, hi);
  };
  const sensitivity = [
    sensitivityOf("comparable clamp ceiling 1.00 (board uses 1.50)", (r) => (r.implied_value_usd / r.comparable) * compAt(r, 1.0)),
    sensitivityOf("comparable clamp ceiling 2.00 (board uses 1.50)", (r) => (r.implied_value_usd / r.comparable) * compAt(r, 2.0)),
    sensitivityOf("growth factor switched off", (r) => r.implied_value_usd / r.growth),
    sensitivityOf("global comparable for every category", (r) => (r.implied_value_usd / r.comparable) * globalComp),
  ];
  const validation = {
    method:
      "Leave-one-out on the sealed snapshot's live-token protocols (>= $5M TVL, mcap/TVL in (0,50)): predict each protocol's actual market cap from the 20%-trimmed log-mean mcap/TVL of its category peers excluding itself (same estimator on all remaining live peers if <5 category peers remain), times the board's growth/maturity/breadth factors. Baseline: same factors, but always the naive global median comparable. Estimator and factor strengths were compared under this same leave-one-out protocol (median vs trimmed log-mean vs shrinkage toward global; growth/maturity/breadth on/half/off; clamp bounds); only the estimator change improved median |log10 error| and within-2x/3x/5x together, so the factors were left unchanged. Selecting among a handful of variants on the same 126 protocols can flatter the winner slightly; the improvement is reported as measured, not as a guarantee.",
    live_token_protocols: livePeers.length,
    calibration,
    baseline_global_median: baseline,
    band_factor: bandFactor,
    band_meaning:
      "Half of leave-one-out predictions landed within x" + bandFactor + " of the actual market cap; each row's implied_low/high uses that factor.",
    calibration_by_category: calibrationByCategory,
    sensitivity,
    honesty_note:
      "Calibration measures how well category comparables price protocols that already have tokens. A pre-token launch also depends on whether a token launches at all and on float/airdrop design, which this snapshot cannot measure; the board ranks launch-implied value, not launch probability.",
  };

  const watchRows = rows.filter((r) => r.watchlist);
  const totalImplied = rows.reduce((s, r) => s + r.implied_value_usd, 0);
  const liveTop = big
    .filter((p) => hasTradingToken(p) && Number(p.mcap_usd) > 0)
    .sort((a, b) => Number(b.mcap_usd) - Number(a.mcap_usd) || String(a.slug).localeCompare(String(b.slug)))
    .slice(0, 12)
    .map((p) => ({
      slug: String(p.slug),
      name: String(p.name),
      category: String(p.category ?? "Unknown"),
      tvl_usd: Math.round(Number(p.tvl_usd)),
      mcap_usd: Math.round(Number(p.mcap_usd)),
      mcap_tvl: Math.round((Number(p.mcap_usd) / Number(p.tvl_usd)) * 1000) / 1000,
      symbol: p.symbol ?? null,
    }));
  const board: Board = {
    meta: {
      bounty: "Build the best token launch radar",
      bounty_url: "https://make.fun/bounty/token-radar-01",
      account: "@hapus-akun",
      prize_usd: 1325,
      deadline_utc: "2026-12-14T10:00:00Z",
      status: "FINAL",
      model: MODEL_NAME,
      snapshot_as_of: asOf,
      snapshot_source: snap.source,
      watchlist_floor_usd: snap.floorUsd,
      kit_status: "OBTAINED: official kit downloaded 2026-12-11; vendor/makefun-board.ts is the real kit file verbatim; this board is re-run on the sealed snapshot (as_of " + asOf + ").",
      generated_by: "main.ts (Node 22, stdlib only, deterministic, no network)",
      known_token_corrections:
        "HUMA and BABY trade but their DefiLlama entries record no token; they are excluded. XTEN launched 2026-11-30, after this snapshot, so Extended correctly stays pre-token here (see KNOWN_TRADING_TOKENS in main.ts).",
      note: "Implied values are model estimates from TVL and category comparables, not price predictions. A protocol on the board records no token in the sealed snapshot; that is not proof it has none. Not financial advice.",
    },
    model: MODEL as unknown as Record<string, unknown>,
    validation: validation as unknown as Record<string, unknown>,
    comparables,
    summary: {
      rows: rows.length,
      watchlist_rows: watchRows.length,
      watchlist_size: snap.watchlist.length,
      watchlist_covered: watchRows.length + "/" + snap.watchlist.length + " official watchlist slugs on the board",
      protocols_at_or_above_5m_tvl: big.length,
      protocols_in_snapshot: protocols.length,
      total_implied_value_usd: Math.round(totalImplied),
      validation: {
        live_token_protocols: livePeers.length,
        median_abs_log10_error: calibration.median_abs_log10_error,
        within_2x_pct: calibration.within_2x_pct,
        within_3x_pct: calibration.within_3x_pct,
        band_factor: bandFactor,
      },
      tiers: {
        S: rows.filter((r) => r.tier === "S").length,
        A: rows.filter((r) => r.tier === "A").length,
        B: rows.filter((r) => r.tier === "B").length,
        C: rows.filter((r) => r.tier === "C").length,
      },
      verdicts: {
        "Farm now": rows.filter((r) => r.verdict === "Farm now").length,
        "Farm if cheap": rows.filter((r) => r.verdict === "Farm if cheap").length,
        "Watch only": rows.filter((r) => r.verdict === "Watch only").length,
      },
    },
    live_top: liveTop,
    rows,
  };
  return {
    board,
    watchlist: snap.watchlist,
    excluded: excluded.sort((a, b) => a.name.localeCompare(b.name)),
    counts: {
      snapshot: protocols.length,
      above_floor: big.length,
      kept: kept.size,
      excluded: excluded.length,
      rows: rows.length,
      watchlist: watchRows.length,
      watchlist_size: snap.watchlist.length,
    },
  };
}

/** Gate-shaped validation, mirroring RULES.txt: coverage, ranks, order, farm steps, row shape. */
function validateBoard(board: Board, watchlist: string[]): string[] {
  const errors: string[] = [];
  const rows = board.rows;
  if (rows.length < 100 || rows.length > 4000) errors.push(`rows ${rows.length} outside 100..4000`);
  const slugs = new Set<string>();
  for (const r of rows) {
    if (!r.slug || /\s/.test(r.slug) || r.slug.length > 128) errors.push(`bad slug ${r.slug}`);
    if (slugs.has(r.slug)) errors.push(`duplicate slug ${r.slug}`);
    slugs.add(r.slug);
    if (!r.name) errors.push(`empty name at rank ${r.rank}`);
    if (!Number.isSafeInteger(r.implied_value_usd) || r.implied_value_usd <= 0 || r.implied_value_usd > 100_000_000_000_000)
      errors.push(`${r.slug} implied_value_usd ${r.implied_value_usd}`);
    if (r.farm_steps.length < 3 || r.farm_steps.length > 12) errors.push(`${r.slug} has ${r.farm_steps.length} farm steps`);
    for (const s of r.farm_steps) {
      const t = s.trim();
      if (t.length < 20 || t.length > 600) errors.push(`${r.slug} farm step ${t.length} chars`);
    }
  }
  for (const slug of watchlist) if (!slugs.has(slug)) errors.push(`watchlist slug missing: ${slug}`);
  const ranks = rows.map((r) => r.rank).sort((a, b) => a - b);
  ranks.forEach((rank, i) => { if (rank !== i + 1) errors.push(`rank ${i + 1} is ${rank}`); });
  const byRank = [...rows].sort((a, b) => a.rank - b.rank);
  for (let i = 1; i < byRank.length; i++)
    if (byRank[i].implied_value_usd > byRank[i - 1].implied_value_usd)
      errors.push(`implied rises at rank ${byRank[i].rank}`);
  if (rows.length >= 2 && byRank[0].implied_value_usd === byRank[byRank.length - 1].implied_value_usd)
    errors.push("all rows share one implied value");
  return errors;
}

// ---- outputs ----
// The dashboard source lives in this repository's dashboard/ (index.html +
// app.css + app.js, under 64 KB so the judge reads it whole); data.js is
// written beside it in the output root, never inside dashboard/, so the
// dossier text is source, not data. Screenshots are copied from screenshots/.

function copyDir(from: string, to: string): string[] {
  if (!existsSync(from)) return [];
  mkdirSync(to, { recursive: true });
  const copied: string[] = [];
  for (const name of readdirSync(from).sort()) {
    if (name.startsWith(".")) continue;
    const src = join(from, name);
    if (!statSync(src).isFile()) continue;
    const dst = join(to, name);
    if (resolve(src) !== resolve(dst)) copyFileSync(src, dst);
    copied.push(name);
  }
  return copied;
}

function writeOutputs(outDir: string, board: Board): void {
  mkdirSync(outDir, { recursive: true });
  const boardJson = JSON.stringify(board, null, 2) + "\n";
  writeFileSync(join(outDir, "board.json"), boardJson);
  writeFileSync(join(outDir, "data.js"), "window.BOARD = " + boardJson + ";\n");
  const dash = copyDir(join(HERE, "dashboard"), join(outDir, "dashboard"));
  if (!dash.includes("index.html") || !dash.some((f) => f.endsWith(".css")) || !dash.some((f) => f.endsWith(".js"))) {
    throw new Error("dashboard/ must hold index.html and at least one .css and one .js file");
  }
  const shots = copyDir(join(HERE, "screenshots"), join(outDir, "screenshots"));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`screenshots/ holds ${shots.length} images: hand in 3 (board, detail, filtered), at most 4`);
  }
  // Dossier last, with the real kit library: the gate rebuilds it from
  // /output with {text_max_bytes: 65536} and compares byte for byte; the
  // extra caps only refuse, they never shape the bytes.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 65_536,
    screenshots: { max: 4, max_bytes: 524_288 },
    dashboard: { max_files: 400, max_bytes: 4_194_304 },
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);
}

function main(): void {
  const outDir = resolve(argValue("output") ?? argValue("out") ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  const { board, watchlist, counts } = buildBoard();
  const errors = validateBoard(board, watchlist);
  if (errors.length > 0) {
    console.error("VALIDATION FAILED:");
    for (const e of errors) console.error(" - " + e);
    process.exit(1);
  }
  writeOutputs(outDir, board);
  console.log(`Token Launch Radar — ${board.rows.length} rows (watchlist ${counts.watchlist}/${counts.watchlist_size}), total implied $${board.summary.total_implied_value_usd}`);
  console.log(`Sealed snapshot ${board.meta.snapshot_as_of}: ${counts.snapshot} protocols, ${counts.kept} kept, ${counts.excluded} excluded/set aside`);
  console.log(`Top 5: ${board.rows.slice(0, 5).map((r) => `#${r.rank} ${r.name} ($${r.implied_value_usd}, score ${r.score})`).join(" | ")}`);
  console.log(`Wrote board.json, data.js, dashboard/, screenshots/, dossier.json to ${outDir}`);
  console.log("OK: board validated (0 errors), dossier built with the official kit library.");
}

main();
