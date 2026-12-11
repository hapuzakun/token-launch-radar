window.BOARD = {
  "meta": {
    "bounty": "Build the best token launch radar",
    "bounty_url": "https://make.fun/bounty/token-radar-01",
    "account": "@hapus-akun",
    "prize_usd": 1325,
    "deadline_utc": "2026-12-14T10:00:00Z",
    "status": "FINAL",
    "model": "radar-2-aggressive",
    "snapshot_as_of": "2026-11-14",
    "snapshot_source": "DefiLlama https://api.llama.fi/protocols, fetched 2026-11-14T01:18:33.201Z",
    "watchlist_floor_usd": 50000000,
    "kit_status": "OBTAINED: official kit downloaded 2026-12-11; vendor/makefun-board.ts is the real kit file verbatim; this board is re-run on the sealed snapshot (as_of 2026-11-14).",
    "generated_by": "main.ts (Node 22, stdlib only, deterministic, no network)",
    "known_token_corrections": "HUMA and BABY trade but their DefiLlama entries record no token; they are excluded. XTEN launched 2026-11-30, after this snapshot, so Extended correctly stays pre-token here (see KNOWN_TRADING_TOKENS in main.ts).",
    "note": "Implied values are model estimates from TVL and category comparables, not price predictions. A protocol on the board records no token in the sealed snapshot; that is not proof it has none. Not financial advice."
  },
  "model": {
    "name": "radar-2-aggressive",
    "formula": "implied = TVL x comparable x growth x maturity x breadth; score = round(0.7 x value_score + 0.3 x signal_score), clamped 1..99",
    "comparable": "median mcap/TVL of live-token peers in the same category (min 5 peers, else global median), clamped 0.05..1.50",
    "growth": "1 + clamp(change_7d_pct, -60, +120) / 100 x 0.5  (missing 7d change = 0)",
    "maturity": "0.6 + min(age_days, 1095) / 1095 x 0.4  (listedAt missing = 0.8 neutral)",
    "breadth": "1 + 0.02 x min(chains - 1, 5)",
    "value_score": "100 x (log10(implied) - 6) / 2.7, clamped 0..100 (so ~$500M implied scores ~100)",
    "signal_score": "25 x size_tier + 25 x growth_tier + 25 x breadth_tier + 25 x maturity_tier; size: TVL>=1B=1, >=500M=0.8, >=100M=0.6, >=50M=0.4, else 0.2; growth: 7d>=20%=1, >=5%=0.75, >=0%=0.5, >=-15%=0.25, else 0; breadth: chains>=10=1, >=5=0.75, >=3=0.5, >=2=0.25, else 0; maturity: age>=1095d=1, >=730d=0.75, >=365d=0.5, >=180d=0.25, else 0.1 (unknown=0.5)",
    "tiers": "S: score>=85, A: >=70, B: >=50, C: below 50",
    "verdicts": "'Farm now' (S/A), 'Farm if cheap' (B), 'Watch only' (C)"
  },
  "comparables": {
    "AI Agents": {
      "median_mcap_tvl": 0.605,
      "peers": 2,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Basis Trading": {
      "median_mcap_tvl": 0.654,
      "peers": 7,
      "used": true,
      "effective_median_mcap_tvl": 0.654
    },
    "Bridge": {
      "median_mcap_tvl": 0.557,
      "peers": 6,
      "used": true,
      "effective_median_mcap_tvl": 0.557
    },
    "CDP": {
      "median_mcap_tvl": 0.169,
      "peers": 3,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "CEX": {
      "median_mcap_tvl": 0.068,
      "peers": 8,
      "used": true,
      "effective_median_mcap_tvl": 0.068
    },
    "Canonical Bridge": {
      "median_mcap_tvl": 0.746,
      "peers": 8,
      "used": true,
      "effective_median_mcap_tvl": 0.746
    },
    "Chain": {
      "median_mcap_tvl": 1.5,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Collateral Management": {
      "median_mcap_tvl": 1.5,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Cross Chain Bridge": {
      "median_mcap_tvl": 1.22,
      "peers": 4,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "DOR": {
      "median_mcap_tvl": 0.09,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Decentralized AI": {
      "median_mcap_tvl": 1.5,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Derivatives": {
      "median_mcap_tvl": 1.5,
      "peers": 2,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Dexs": {
      "median_mcap_tvl": 0.342,
      "peers": 11,
      "used": true,
      "effective_median_mcap_tvl": 0.342
    },
    "Dual-Token Stablecoin": {
      "median_mcap_tvl": 0.05,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Indexes": {
      "median_mcap_tvl": 0.148,
      "peers": 3,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Launchpad": {
      "median_mcap_tvl": 0.131,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Lending": {
      "median_mcap_tvl": 0.132,
      "peers": 15,
      "used": true,
      "effective_median_mcap_tvl": 0.132
    },
    "Leveraged Farming": {
      "median_mcap_tvl": 0.172,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Liquid Restaking": {
      "median_mcap_tvl": 0.183,
      "peers": 2,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Liquid Staking": {
      "median_mcap_tvl": 0.05,
      "peers": 9,
      "used": true,
      "effective_median_mcap_tvl": 0.05
    },
    "Liquidity Manager": {
      "median_mcap_tvl": 0.05,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "NFT Marketplace": {
      "median_mcap_tvl": 1.5,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Onchain Capital Allocator": {
      "median_mcap_tvl": 0.05,
      "peers": 2,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Options": {
      "median_mcap_tvl": 1.5,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Payments": {
      "median_mcap_tvl": 0.181,
      "peers": 2,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Privacy": {
      "median_mcap_tvl": 0.969,
      "peers": 3,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "RWA": {
      "median_mcap_tvl": 0.275,
      "peers": 9,
      "used": true,
      "effective_median_mcap_tvl": 0.275
    },
    "Restaking": {
      "median_mcap_tvl": 0.05,
      "peers": 2,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Risk Curators": {
      "median_mcap_tvl": 1.5,
      "peers": 1,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Staking Pool": {
      "median_mcap_tvl": 0.05,
      "peers": 2,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Token Locker": {
      "median_mcap_tvl": 1.5,
      "peers": 2,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Yield Aggregator": {
      "median_mcap_tvl": 0.151,
      "peers": 4,
      "used": false,
      "effective_median_mcap_tvl": 0.205
    },
    "Yield": {
      "median_mcap_tvl": 0.191,
      "peers": 9,
      "used": true,
      "effective_median_mcap_tvl": 0.191
    }
  },
  "summary": {
    "rows": 210,
    "watchlist_rows": 40,
    "watchlist_size": 40,
    "watchlist_covered": "40/40 official watchlist slugs on the board",
    "protocols_at_or_above_5m_tvl": 758,
    "protocols_in_snapshot": 758,
    "total_implied_value_usd": 3722636638,
    "tiers": {
      "S": 3,
      "A": 4,
      "B": 20,
      "C": 183
    },
    "verdicts": {
      "Farm now": 7,
      "Farm if cheap": 20,
      "Watch only": 183
    }
  },
  "live_top": [
    {
      "slug": "rain",
      "name": "Rain",
      "category": "Prediction Market",
      "tvl_usd": 6612528,
      "mcap_usd": 2646363290,
      "mcap_tvl": 400.204,
      "symbol": "RAIN"
    },
    {
      "slug": "okx",
      "name": "OKX",
      "category": "CEX",
      "tvl_usd": 26324198228,
      "mcap_usd": 1969858392,
      "mcap_tvl": 0.075,
      "symbol": "OKB"
    },
    {
      "slug": "aave-v2",
      "name": "Aave V2",
      "category": "Lending",
      "tvl_usd": 90919562,
      "mcap_usd": 1723499485,
      "mcap_tvl": 18.956,
      "symbol": "AAVE"
    },
    {
      "slug": "mantle-bridge",
      "name": "Mantle Bridge",
      "category": "Canonical Bridge",
      "tvl_usd": 91611319,
      "mcap_usd": 1332654362,
      "mcap_tvl": 14.547,
      "symbol": "MNT"
    },
    {
      "slug": "bitway-earn",
      "name": "Bitway Earn",
      "category": "Basis Trading",
      "tvl_usd": 33419734,
      "mcap_usd": 1208793873,
      "mcap_tvl": 36.17,
      "symbol": "BTW"
    },
    {
      "slug": "gate",
      "name": "Gate",
      "category": "CEX",
      "tvl_usd": 5458552782,
      "mcap_usd": 919670267,
      "mcap_tvl": 0.168,
      "symbol": "GT"
    },
    {
      "slug": "polygon-bridge",
      "name": "Polygon Bridge",
      "category": "Canonical Bridge",
      "tvl_usd": 2561365424,
      "mcap_usd": 901671433,
      "mcap_tvl": 0.352,
      "symbol": "POL"
    },
    {
      "slug": "nexo",
      "name": "Nexo",
      "category": "CEX",
      "tvl_usd": 10168509,
      "mcap_usd": 705918665,
      "mcap_tvl": 69.422,
      "symbol": "NEXO"
    },
    {
      "slug": "falcon-finance",
      "name": "Falcon Finance",
      "category": "Basis Trading",
      "tvl_usd": 1557707205,
      "mcap_usd": 318146200,
      "mcap_tvl": 0.204,
      "symbol": "FF"
    },
    {
      "slug": "starknet-bridge",
      "name": "Starknet Bridge",
      "category": "Canonical Bridge",
      "tvl_usd": 213051107,
      "mcap_usd": 286418424,
      "mcap_tvl": 1.344,
      "symbol": "STRK"
    },
    {
      "slug": "lido",
      "name": "Lido",
      "category": "Liquid Staking",
      "tvl_usd": 18721539391,
      "mcap_usd": 251037363,
      "mcap_tvl": 0.013,
      "symbol": "LDO"
    },
    {
      "slug": "backpack",
      "name": "Backpack",
      "category": "CEX",
      "tvl_usd": 473943961,
      "mcap_usd": 210972043,
      "mcap_tvl": 0.445,
      "symbol": "BP"
    }
  ],
  "rows": [
    {
      "rank": 1,
      "name": "Steakhouse Financial",
      "slug": "steakhouse-financial",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Ethereum",
        "Robinhood Chain",
        "Arbitrum",
        "Solana",
        "Monad",
        "Arc",
        "Katana",
        "Polygon",
        "Unichain",
        "Corn"
      ],
      "tvl": 2753981495,
      "tvl_usd": 2753981495,
      "change_7d": -2.19,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.989,
      "maturity": 0.798,
      "breadth": 1.1,
      "implied_value": 489336831,
      "implied_value_usd": 489336831,
      "value_score": 99.6,
      "signal_score": 68.8,
      "score": 90,
      "tier": "S",
      "verdict": "Farm now",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 2,
      "name": "Sentora Curator",
      "slug": "sentora-curator",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Ink",
        "Solana",
        "Tempo"
      ],
      "tvl": 2757585593,
      "tvl_usd": 2757585593,
      "change_7d": 2.37,
      "age_days": 407,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.012,
      "maturity": 0.749,
      "breadth": 1.06,
      "implied_value": 452987006,
      "implied_value_usd": 452987006,
      "value_score": 98.4,
      "signal_score": 62.5,
      "score": 88,
      "tier": "S",
      "verdict": "Farm now",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 3,
      "name": "Gauntlet",
      "slug": "gauntlet",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Binance",
        "Ethereum",
        "Arbitrum",
        "Stable",
        "Morph",
        "Solana",
        "Hyperliquid L1",
        "Polygon",
        "Optimism",
        "Unichain",
        "Katana",
        "Arc",
        "Tempo"
      ],
      "tvl": 1577685462,
      "tvl_usd": 1577685462,
      "change_7d": 5.65,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.028,
      "maturity": 0.798,
      "breadth": 1.1,
      "implied_value": 291437147,
      "implied_value_usd": 291437147,
      "value_score": 91.3,
      "signal_score": 81.3,
      "score": 88,
      "tier": "S",
      "verdict": "Farm now",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 4,
      "name": "Veda",
      "slug": "veda",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ink",
        "Ethereum",
        "Optimism",
        "Monad",
        "Plasma",
        "Hyperliquid L1",
        "Arbitrum",
        "Base",
        "Berachain",
        "Sonic",
        "Binance",
        "BOB",
        "Scroll"
      ],
      "tvl": 1563415482,
      "tvl_usd": 1563415482,
      "change_7d": -8.29,
      "age_days": 632,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.959,
      "maturity": 0.831,
      "breadth": 1.1,
      "implied_value": 280195456,
      "implied_value_usd": 280195456,
      "value_score": 90.6,
      "signal_score": 68.8,
      "score": 84,
      "tier": "A",
      "verdict": "Farm now",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 5,
      "name": "USDD",
      "slug": "usdd",
      "category": "CDP",
      "chains": [
        "Tron",
        "Ethereum",
        "Binance"
      ],
      "tvl": 1055793606,
      "tvl_usd": 1055793606,
      "change_7d": -2.81,
      "age_days": 611,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.986,
      "maturity": 0.823,
      "breadth": 1.04,
      "implied_value": 182316518,
      "implied_value_usd": 182316518,
      "value_score": 83.7,
      "signal_score": 56.3,
      "score": 75,
      "tier": "A",
      "verdict": "Farm now",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 6,
      "name": "BitFi Basis",
      "slug": "bitfi-basis",
      "category": "Basis Trading",
      "chains": [
        "Binance",
        "Ethereum",
        "Base",
        "Pharos",
        "Hemi",
        "Bitlayer",
        "CORE"
      ],
      "tvl": 214934379,
      "tvl_usd": 214934379,
      "change_7d": -10.26,
      "age_days": 638,
      "comparable": 0.654,
      "comparable_peers": 7,
      "growth": 0.949,
      "maturity": 0.833,
      "breadth": 1.1,
      "implied_value": 122202546,
      "implied_value_usd": 122202546,
      "value_score": 77.3,
      "signal_score": 52.5,
      "score": 70,
      "tier": "A",
      "verdict": "Farm now",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset",
          "why": "Base interaction; volume counts",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold 4+ weeks and let yield accrue",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset in lending or LP on the same chain",
          "why": "Multi-contract usage",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol's second product (savings / second asset) if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset. Why it counts: Base interaction; volume counts. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and let yield accrue. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset in lending or LP on the same chain. Why it counts: Multi-contract usage. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Add a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Try the protocol's second product (savings / second asset) if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 48,
      "farm_time_minutes": 65
    },
    {
      "rank": 7,
      "name": "Upshift",
      "slug": "upshift",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Stellar",
        "Flare",
        "Monad",
        "Hyperliquid L1",
        "Avalanche",
        "Solana",
        "Fluent",
        "Base",
        "Citrea",
        "Sui",
        "Plasma",
        "Binance",
        "Mezo",
        "Ink"
      ],
      "tvl": 499083733,
      "tvl_usd": 499083733,
      "change_7d": 8.31,
      "age_days": 710,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.042,
      "maturity": 0.859,
      "breadth": 1.1,
      "implied_value": 100524571,
      "implied_value_usd": 100524571,
      "value_score": 74.2,
      "signal_score": 71.3,
      "score": 73,
      "tier": "A",
      "verdict": "Farm now",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 8,
      "name": "Bittensor dTAO",
      "slug": "bittensor-dtao",
      "category": "Dexs",
      "chains": [
        "Bittensor"
      ],
      "tvl": 376026255,
      "tvl_usd": 376026255,
      "change_7d": -6.56,
      "age_days": 56,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.967,
      "maturity": 0.62,
      "breadth": 1,
      "implied_value": 77174493,
      "implied_value_usd": 77174493,
      "value_score": 69.9,
      "signal_score": 23.8,
      "score": 56,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 9,
      "name": "OnRe",
      "slug": "onre",
      "category": "RWA",
      "chains": [
        "Solana"
      ],
      "tvl": 308882355,
      "tvl_usd": 308882355,
      "change_7d": 0.11,
      "age_days": 488,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1.001,
      "maturity": 0.778,
      "breadth": 1,
      "implied_value": 66143640,
      "implied_value_usd": 66143640,
      "value_score": 67.4,
      "signal_score": 40,
      "score": 59,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $0.05 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.2,
      "farm_time_minutes": 75
    },
    {
      "rank": 10,
      "name": "Polymarket International",
      "slug": "polymarket-international",
      "category": "Prediction Market",
      "chains": [
        "Polygon"
      ],
      "tvl": 320193439,
      "tvl_usd": 320193439,
      "change_7d": -1.08,
      "age_days": 1845,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.995,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 65148456,
      "implied_value_usd": 65148456,
      "value_score": 67.2,
      "signal_score": 46.3,
      "score": 61,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Place a small bet with a variable amount (e.g. $27) on a live market",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Trade a second market in a different category",
          "why": "Multi-market usage; not a single-trade farmer",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Provide liquidity to a market if the protocol offers it",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different amount",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 5,
          "action": "Resolve / claim winnings and re-stake a portion",
          "why": "Claim + re-trade is a distinct activity pattern",
          "est_cost_usd": 0.2,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join community / governance channels if open",
          "why": "Community participation supports eligibility",
          "est_cost_usd": 0,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Place a small bet with a variable amount (e.g. $27) on a live market. Why it counts: Base trading activity; volume counts. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Trade a second market in a different category. Why it counts: Multi-market usage; not a single-trade farmer. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Provide liquidity to a market if the protocol offers it. Why it counts: LP is a separate qualifying criterion. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different amount. Why it counts: Active months matter more than one big day. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Resolve / claim winnings and re-stake a portion. Why it counts: Claim + re-trade is a distinct activity pattern. Cost: about $0.20 gas. Time: about 10 minutes.",
        "Join community / governance channels if open. Why it counts: Community participation supports eligibility. Cost: about $0.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.6,
      "farm_time_minutes": 50
    },
    {
      "rank": 11,
      "name": "Nonce Capital",
      "slug": "nonce-capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Optimism"
      ],
      "tvl": 513783671,
      "tvl_usd": 513783671,
      "change_7d": -9.74,
      "age_days": 45,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.951,
      "maturity": 0.616,
      "breadth": 1.02,
      "implied_value": 62869474,
      "implied_value_usd": 62869474,
      "value_score": 66.6,
      "signal_score": 35,
      "score": 57,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 12,
      "name": "OpenTrade",
      "slug": "opentrade",
      "category": "RWA",
      "chains": [
        "Avalanche",
        "Ethereum",
        "Plume Mainnet"
      ],
      "tvl": 241501527,
      "tvl_usd": 241501527,
      "change_7d": -1.64,
      "age_days": 708,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 0.992,
      "maturity": 0.859,
      "breadth": 1.04,
      "implied_value": 58818205,
      "implied_value_usd": 58818205,
      "value_score": 65.5,
      "signal_score": 46.3,
      "score": 60,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 32,
      "farm_time_minutes": 75
    },
    {
      "rank": 13,
      "name": "CIAN Yield Layer",
      "slug": "cian-yield-layer",
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum",
        "Mantle",
        "Arbitrum",
        "Optimism",
        "Base",
        "Binance",
        "Scroll"
      ],
      "tvl": 280281384,
      "tvl_usd": 280281384,
      "change_7d": 4.67,
      "age_days": 726,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.023,
      "maturity": 0.865,
      "breadth": 1.1,
      "implied_value": 55844571,
      "implied_value_usd": 55844571,
      "value_score": 64.7,
      "signal_score": 58.8,
      "score": 63,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 14,
      "name": "Plume Vaults",
      "slug": "plume-vaults",
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Plume Mainnet",
        "Solana",
        "Binance",
        "Avalanche"
      ],
      "tvl": 211537977,
      "tvl_usd": 211537977,
      "change_7d": -3.08,
      "age_days": 749,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 0.985,
      "maturity": 0.874,
      "breadth": 1.08,
      "implied_value": 54040415,
      "implied_value_usd": 54040415,
      "value_score": 64.2,
      "signal_score": 58.8,
      "score": 63,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 32,
      "farm_time_minutes": 75
    },
    {
      "rank": 15,
      "name": "Symbiotic",
      "slug": "symbiotic",
      "category": "Collateral Markets",
      "chains": [
        "Ethereum"
      ],
      "tvl": 253923299,
      "tvl_usd": 253923299,
      "change_7d": -12.03,
      "age_days": 886,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.94,
      "maturity": 0.924,
      "breadth": 1,
      "implied_value": 45093373,
      "implied_value_usd": 45093373,
      "value_score": 61.3,
      "signal_score": 40,
      "score": 55,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 16,
      "name": "RockawayX",
      "slug": "rockawayx",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Solana",
        "Pharos",
        "Monad",
        "Sei",
        "Base",
        "Binance",
        "Citrea",
        "Etherlink",
        "Plume Mainnet"
      ],
      "tvl": 292506628,
      "tvl_usd": 292506628,
      "change_7d": -2.55,
      "age_days": 233,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.987,
      "maturity": 0.685,
      "breadth": 1.1,
      "implied_value": 44521978,
      "implied_value_usd": 44521978,
      "value_score": 61.1,
      "signal_score": 52.5,
      "score": 58,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 17,
      "name": "Defi Saver Asset Management",
      "slug": "defi-saver-asset-management",
      "category": "CDP Manager",
      "chains": [
        "Ethereum",
        "Arbitrum",
        "Optimism",
        "Base"
      ],
      "tvl": 276366296,
      "tvl_usd": 276366296,
      "change_7d": -19.58,
      "age_days": null,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.902,
      "maturity": 0.8,
      "breadth": 1.06,
      "implied_value": 43249719,
      "implied_value_usd": 43249719,
      "value_score": 60.6,
      "signal_score": 40,
      "score": 54,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 18,
      "name": "Hyperithm",
      "slug": "hyperithm",
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Arbitrum",
        "Plasma",
        "Solana",
        "Hyperliquid L1",
        "Katana",
        "Stable",
        "XRPL EVM",
        "Binance"
      ],
      "tvl": 221638535,
      "tvl_usd": 221638535,
      "change_7d": -4.37,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.978,
      "maturity": 0.798,
      "breadth": 1.1,
      "implied_value": 38947174,
      "implied_value_usd": 38947174,
      "value_score": 58.9,
      "signal_score": 58.8,
      "score": 59,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 19,
      "name": "R25",
      "slug": "r25",
      "category": "RWA",
      "chains": [
        "Pharos",
        "Sui"
      ],
      "tvl": 198206607,
      "tvl_usd": 198206607,
      "change_7d": 0.3,
      "age_days": 199,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1.001,
      "maturity": 0.673,
      "breadth": 1.02,
      "implied_value": 37455597,
      "implied_value_usd": 37455597,
      "value_score": 58.3,
      "signal_score": 40,
      "score": 53,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.4,
      "farm_time_minutes": 75
    },
    {
      "rank": 20,
      "name": "Hive Protocol",
      "slug": "hive-protocol",
      "category": "Chain",
      "chains": [
        "BSquared"
      ],
      "tvl": 198776765,
      "tvl_usd": 198776765,
      "change_7d": -10.18,
      "age_days": 925,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.949,
      "maturity": 0.938,
      "breadth": 1,
      "implied_value": 36197501,
      "implied_value_usd": 36197501,
      "value_score": 57.7,
      "signal_score": 40,
      "score": 52,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 21,
      "name": "K3 Capital",
      "slug": "k3-capital",
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Optimism",
        "Hyperliquid L1",
        "Plasma",
        "Arbitrum",
        "Binance",
        "Unichain",
        "Avalanche"
      ],
      "tvl": 207711162,
      "tvl_usd": 207711162,
      "change_7d": -8.9,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.955,
      "maturity": 0.798,
      "breadth": 1.1,
      "implied_value": 35655078,
      "implied_value_usd": 35655078,
      "value_score": 57.5,
      "signal_score": 52.5,
      "score": 56,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 22,
      "name": "Mellow Core",
      "slug": "mellow-core",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Robinhood Chain",
        "RSK",
        "Mezo",
        "Monad"
      ],
      "tvl": 232572763,
      "tvl_usd": 232572763,
      "change_7d": -8.53,
      "age_days": 290,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.957,
      "maturity": 0.706,
      "breadth": 1.08,
      "implied_value": 34726238,
      "implied_value_usd": 34726238,
      "value_score": 57.1,
      "signal_score": 46.3,
      "score": 54,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 23,
      "name": "Lightning Network",
      "slug": "lightning-network",
      "category": "Payments",
      "chains": [
        "Bitcoin"
      ],
      "tvl": 217862346,
      "tvl_usd": 217862346,
      "change_7d": -10.14,
      "age_days": null,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.949,
      "maturity": 0.8,
      "breadth": 1,
      "implied_value": 33846386,
      "implied_value_usd": 33846386,
      "value_score": 56.6,
      "signal_score": 33.8,
      "score": 50,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 24,
      "name": "Tori Finance",
      "slug": "tori-finance",
      "category": "Basis Trading",
      "chains": [
        "Ethereum"
      ],
      "tvl": 77392441,
      "tvl_usd": 77392441,
      "change_7d": 4.64,
      "age_days": 143,
      "comparable": 0.654,
      "comparable_peers": 7,
      "growth": 1.023,
      "maturity": 0.652,
      "breadth": 1,
      "implied_value": 33778109,
      "implied_value_usd": 33778109,
      "value_score": 56.6,
      "signal_score": 25,
      "score": 47,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset",
          "why": "Base interaction; volume counts",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold 4+ weeks and let yield accrue",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset in lending or LP on the same chain",
          "why": "Multi-contract usage",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol's second product (savings / second asset) if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset. Why it counts: Base interaction; volume counts. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and let yield accrue. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset in lending or LP on the same chain. Why it counts: Multi-contract usage. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Add a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Try the protocol's second product (savings / second asset) if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 48,
      "farm_time_minutes": 65
    },
    {
      "rank": 25,
      "name": "Axis",
      "slug": "axis",
      "category": "Basis Trading",
      "chains": [
        "Ethereum"
      ],
      "tvl": 70145354,
      "tvl_usd": 70145354,
      "change_7d": 2.33,
      "age_days": 86,
      "comparable": 0.654,
      "comparable_peers": 7,
      "growth": 1.012,
      "maturity": 0.631,
      "breadth": 1,
      "implied_value": 29303914,
      "implied_value_usd": 29303914,
      "value_score": 54.3,
      "signal_score": 25,
      "score": 46,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset",
          "why": "Base interaction; volume counts",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold 4+ weeks and let yield accrue",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset in lending or LP on the same chain",
          "why": "Multi-contract usage",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol's second product (savings / second asset) if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset. Why it counts: Base interaction; volume counts. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and let yield accrue. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset in lending or LP on the same chain. Why it counts: Multi-contract usage. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Add a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Try the protocol's second product (savings / second asset) if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 48,
      "farm_time_minutes": 65
    },
    {
      "rank": 26,
      "name": "Lagoon",
      "slug": "lagoon",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Arbitrum",
        "Base",
        "Binance",
        "Avalanche",
        "Plasma",
        "Hyperliquid L1",
        "TAC",
        "Hemi",
        "Linea",
        "Rayls",
        "Monad",
        "Robinhood Chain",
        "Optimism",
        "Katana",
        "Sonic",
        "Mantle",
        "Arc",
        "Berachain",
        "Flare",
        "Polygon",
        "Unichain",
        "World Chain"
      ],
      "tvl": 151263522,
      "tvl_usd": 151263522,
      "change_7d": -3.3,
      "age_days": 691,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.984,
      "maturity": 0.852,
      "breadth": 1.1,
      "implied_value": 28537231,
      "implied_value_usd": 28537231,
      "value_score": 53.9,
      "signal_score": 58.8,
      "score": 55,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 27,
      "name": "Lofty",
      "slug": "lofty",
      "category": "RWA",
      "chains": [
        "Algorand"
      ],
      "tvl": 101135900,
      "tvl_usd": 101135900,
      "change_7d": 0.03,
      "age_days": 1563,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 27815849,
      "implied_value_usd": 27815849,
      "value_score": 53.5,
      "signal_score": 52.5,
      "score": 53,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 4,
      "farm_time_minutes": 75
    },
    {
      "rank": 28,
      "name": "Clearstar",
      "slug": "clearstar",
      "category": "Risk Curators",
      "chains": [
        "Flare",
        "Base",
        "Ethereum",
        "Monad",
        "Hyperliquid L1",
        "Starknet",
        "Katana",
        "Arbitrum",
        "Hemi",
        "Unichain",
        "Polygon"
      ],
      "tvl": 161773491,
      "tvl_usd": 161773491,
      "change_7d": -10.09,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.95,
      "maturity": 0.798,
      "breadth": 1.1,
      "implied_value": 27596454,
      "implied_value_usd": 27596454,
      "value_score": 53.4,
      "signal_score": 58.8,
      "score": 55,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 29,
      "name": "b14g",
      "slug": "b14g",
      "category": "Restaking",
      "chains": [
        "Bitcoin",
        "CORE",
        "Babylon Genesis"
      ],
      "tvl": 173941404,
      "tvl_usd": 173941404,
      "change_7d": -28.53,
      "age_days": 694,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.857,
      "maturity": 0.854,
      "breadth": 1.04,
      "implied_value": 27079849,
      "implied_value_usd": 27079849,
      "value_score": 53.1,
      "signal_score": 40,
      "score": 49,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 30,
      "name": "Liquid Collective",
      "slug": "liquid-collective",
      "category": "Liquid Staking",
      "chains": [
        "Ethereum"
      ],
      "tvl": 545612724,
      "tvl_usd": 545612724,
      "change_7d": -10.8,
      "age_days": 1186,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.946,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 25807318,
      "implied_value_usd": 25807318,
      "value_score": 52.3,
      "signal_score": 51.3,
      "score": 52,
      "tier": "B",
      "verdict": "Farm if cheap",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 31,
      "name": "Saturn",
      "slug": "saturn",
      "category": "Stablecoin Wrapper",
      "chains": [
        "Ethereum",
        "Monad",
        "Binance"
      ],
      "tvl": 154313682,
      "tvl_usd": 154313682,
      "change_7d": -0.75,
      "age_days": 219,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.996,
      "maturity": 0.68,
      "breadth": 1.04,
      "implied_value": 22241549,
      "implied_value_usd": 22241549,
      "value_score": 49.9,
      "signal_score": 40,
      "score": 47,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 32,
      "name": "Figure Markets Prime",
      "slug": "figure-markets-prime",
      "category": "Lending",
      "chains": [
        "Provenance"
      ],
      "tvl": 190506995,
      "tvl_usd": 190506995,
      "change_7d": 18.03,
      "age_days": 474,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 1.09,
      "maturity": 0.773,
      "breadth": 1,
      "implied_value": 21195459,
      "implied_value_usd": 21195459,
      "value_score": 49.1,
      "signal_score": 46.3,
      "score": 48,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 1,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $1.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $1.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 8,
      "farm_time_minutes": 80
    },
    {
      "rank": 33,
      "name": "Figure Markets Exchange",
      "slug": "figure-markets-exchange",
      "category": "OTC Marketplace",
      "chains": [
        "Provenance"
      ],
      "tvl": 131265792,
      "tvl_usd": 131265792,
      "change_7d": 2.28,
      "age_days": 474,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.011,
      "maturity": 0.773,
      "breadth": 1,
      "implied_value": 20998787,
      "implied_value_usd": 20998787,
      "value_score": 49,
      "signal_score": 40,
      "score": 46,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 34,
      "name": "Ember",
      "slug": "ember",
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Sui",
        "Base",
        "Pharos",
        "Monad",
        "Arbitrum"
      ],
      "tvl": 90012351,
      "tvl_usd": 90012351,
      "change_7d": -5.96,
      "age_days": 423,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 0.97,
      "maturity": 0.755,
      "breadth": 1.1,
      "implied_value": 19932483,
      "implied_value_usd": 19932483,
      "value_score": 48.1,
      "signal_score": 47.5,
      "score": 48,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 32,
      "farm_time_minutes": 75
    },
    {
      "rank": 35,
      "name": "Galaxy Curation",
      "slug": "galaxy-curation",
      "category": "Risk Curators",
      "chains": [
        "Arc",
        "Ethereum",
        "Base"
      ],
      "tvl": 129994276,
      "tvl_usd": 129994276,
      "change_7d": 11.23,
      "age_days": 177,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.056,
      "maturity": 0.665,
      "breadth": 1.04,
      "implied_value": 19414895,
      "implied_value_usd": 19414895,
      "value_score": 47.7,
      "signal_score": 48.8,
      "score": 48,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 36,
      "name": "Valos",
      "slug": "valos",
      "category": "RWA",
      "chains": [
        "Monad"
      ],
      "tvl": 106328133,
      "tvl_usd": 106328133,
      "change_7d": 0.15,
      "age_days": 113,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1.001,
      "maturity": 0.641,
      "breadth": 1,
      "implied_value": 18764759,
      "implied_value_usd": 18764759,
      "value_score": 47.2,
      "signal_score": 30,
      "score": 42,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 4,
      "farm_time_minutes": 75
    },
    {
      "rank": 37,
      "name": "Extended Perps",
      "slug": "extended-perps",
      "category": "Derivatives",
      "chains": [
        "Arc",
        "Ethereum",
        "Starknet"
      ],
      "tvl": 96412875,
      "tvl_usd": 96412875,
      "change_7d": -4.87,
      "age_days": 613,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.976,
      "maturity": 0.824,
      "breadth": 1.04,
      "implied_value": 16489363,
      "implied_value_usd": 16489363,
      "value_score": 45.1,
      "signal_score": 41.3,
      "score": 44,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 65
    },
    {
      "rank": 38,
      "name": "Manta CeDeFi",
      "slug": "manta-cedefi",
      "category": "Basis Trading",
      "chains": [
        "Manta"
      ],
      "tvl": 26526263,
      "tvl_usd": 26526263,
      "change_7d": -0.67,
      "age_days": 905,
      "comparable": 0.654,
      "comparable_peers": 7,
      "growth": 0.997,
      "maturity": 0.931,
      "breadth": 1,
      "implied_value": 16090188,
      "implied_value_usd": 16090188,
      "value_score": 44.7,
      "signal_score": 30,
      "score": 40,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset",
          "why": "Base interaction; volume counts",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold 4+ weeks and let yield accrue",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset in lending or LP on the same chain",
          "why": "Multi-contract usage",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol's second product (savings / second asset) if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset. Why it counts: Base interaction; volume counts. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and let yield accrue. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset in lending or LP on the same chain. Why it counts: Multi-contract usage. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Add a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Try the protocol's second product (savings / second asset) if offered. Why it counts: Multi-feature usage. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 6,
      "farm_time_minutes": 65
    },
    {
      "rank": 39,
      "name": "Doppler Finance",
      "slug": "doppler-finance",
      "category": "CeDeFi",
      "chains": [
        "Ripple",
        "Ethereum"
      ],
      "tvl": 93316487,
      "tvl_usd": 93316487,
      "change_7d": -14.49,
      "age_days": 638,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.928,
      "maturity": 0.833,
      "breadth": 1.02,
      "implied_value": 15046140,
      "implied_value_usd": 15046140,
      "value_score": 43.6,
      "signal_score": 35,
      "score": 41,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 40,
      "name": "Armitage by Wintermute",
      "slug": "armitage-by-wintermute",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl": 103480212,
      "tvl_usd": 103480212,
      "change_7d": 5.77,
      "age_days": 178,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.029,
      "maturity": 0.665,
      "breadth": 1,
      "implied_value": 14484223,
      "implied_value_usd": 14484223,
      "value_score": 43,
      "signal_score": 36.3,
      "score": 41,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 41,
      "name": "Liminal Basis",
      "slug": "liminal-basis",
      "category": "Basis Trading",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl": 25662087,
      "tvl_usd": 25662087,
      "change_7d": 21.27,
      "age_days": 476,
      "comparable": 0.654,
      "comparable_peers": 7,
      "growth": 1.106,
      "maturity": 0.774,
      "breadth": 1,
      "implied_value": 14369567,
      "implied_value_usd": 14369567,
      "value_score": 42.9,
      "signal_score": 42.5,
      "score": 43,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset",
          "why": "Base interaction; volume counts",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold 4+ weeks and let yield accrue",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset in lending or LP on the same chain",
          "why": "Multi-contract usage",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol's second product (savings / second asset) if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset. Why it counts: Base interaction; volume counts. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and let yield accrue. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset in lending or LP on the same chain. Why it counts: Multi-contract usage. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Add a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Try the protocol's second product (savings / second asset) if offered. Why it counts: Multi-feature usage. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 6,
      "farm_time_minutes": 65
    },
    {
      "rank": 42,
      "name": "Noble",
      "slug": "noble",
      "category": "Chain",
      "chains": [
        "Noble"
      ],
      "tvl": 83040073,
      "tvl_usd": 83040073,
      "change_7d": -5.23,
      "age_days": null,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.974,
      "maturity": 0.8,
      "breadth": 1,
      "implied_value": 13234685,
      "implied_value_usd": 13234685,
      "value_score": 41.5,
      "signal_score": 28.8,
      "score": 38,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 43,
      "name": "Curvance",
      "slug": "curvance",
      "category": "Lending",
      "chains": [
        "Monad"
      ],
      "tvl": 136345059,
      "tvl_usd": 136345059,
      "change_7d": 0.68,
      "age_days": 352,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 1.003,
      "maturity": 0.729,
      "breadth": 1,
      "implied_value": 13157153,
      "implied_value_usd": 13157153,
      "value_score": 41.5,
      "signal_score": 33.8,
      "score": 39,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 1,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $1.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $1.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 8,
      "farm_time_minutes": 80
    },
    {
      "rank": 44,
      "name": "IPOR Fusion",
      "slug": "ipor-fusion",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Base",
        "Ethereum",
        "Arbitrum",
        "Katana",
        "Unichain",
        "Avalanche",
        "Plasma",
        "Hyperliquid L1",
        "Monad",
        "Ink",
        "Robinhood Chain",
        "Flare"
      ],
      "tvl": 68250116,
      "tvl_usd": 68250116,
      "change_7d": -13.57,
      "age_days": 792,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.932,
      "maturity": 0.889,
      "breadth": 1.1,
      "implied_value": 12731630,
      "implied_value_usd": 12731630,
      "value_score": 40.9,
      "signal_score": 60,
      "score": 47,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 45,
      "name": "Nado Spot",
      "slug": "nado-spot",
      "category": "Dexs",
      "chains": [
        "Ink"
      ],
      "tvl": 51104757,
      "tvl_usd": 51104757,
      "change_7d": -4.83,
      "age_days": 345,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.976,
      "maturity": 0.726,
      "breadth": 1,
      "implied_value": 12382641,
      "implied_value_usd": 12382641,
      "value_score": 40.5,
      "signal_score": 22.5,
      "score": 35,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 46,
      "name": "Drakewell",
      "slug": "drakewell",
      "category": "Basis Trading",
      "chains": [
        "Arbitrum",
        "Ethereum",
        "Aleo"
      ],
      "tvl": 28230939,
      "tvl_usd": 28230939,
      "change_7d": 3.26,
      "age_days": 43,
      "comparable": 0.654,
      "comparable_peers": 7,
      "growth": 1.016,
      "maturity": 0.616,
      "breadth": 1.04,
      "implied_value": 12014982,
      "implied_value_usd": 12014982,
      "value_score": 40,
      "signal_score": 32.5,
      "score": 38,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset",
          "why": "Base interaction; volume counts",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold 4+ weeks and let yield accrue",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset in lending or LP on the same chain",
          "why": "Multi-contract usage",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol's second product (savings / second asset) if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset. Why it counts: Base interaction; volume counts. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and let yield accrue. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset in lending or LP on the same chain. Why it counts: Multi-contract usage. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Add a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Try the protocol's second product (savings / second asset) if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 48,
      "farm_time_minutes": 65
    },
    {
      "rank": 47,
      "name": "infiniFi",
      "slug": "infinifi",
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Monad",
        "Base"
      ],
      "tvl": 70716524,
      "tvl_usd": 70716524,
      "change_7d": -3.28,
      "age_days": 535,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 0.984,
      "maturity": 0.795,
      "breadth": 1.04,
      "implied_value": 10990478,
      "implied_value_usd": 10990478,
      "value_score": 38.6,
      "signal_score": 41.3,
      "score": 39,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 48,
      "name": "Keyrock",
      "slug": "keyrock",
      "category": "Risk Curators",
      "chains": [
        "Arc",
        "Ethereum"
      ],
      "tvl": 83070632,
      "tvl_usd": 83070632,
      "change_7d": -0.6,
      "age_days": 73,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.997,
      "maturity": 0.627,
      "breadth": 1.02,
      "implied_value": 10830106,
      "implied_value_usd": 10830106,
      "value_score": 38.3,
      "signal_score": 25,
      "score": 34,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 49,
      "name": "Stellar DeFi Hub",
      "slug": "stellar-defi-hub",
      "category": "Farm",
      "chains": [
        "Stellar"
      ],
      "tvl": 83161634,
      "tvl_usd": 83161634,
      "change_7d": 0.6,
      "age_days": 92,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.003,
      "maturity": 0.634,
      "breadth": 1,
      "implied_value": 10811832,
      "implied_value_usd": 10811832,
      "value_score": 38.3,
      "signal_score": 25,
      "score": 34,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 50,
      "name": "Tydro",
      "slug": "tydro",
      "category": "Lending",
      "chains": [
        "Ink"
      ],
      "tvl": 111314194,
      "tvl_usd": 111314194,
      "change_7d": -4.89,
      "age_days": 394,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.976,
      "maturity": 0.744,
      "breadth": 1,
      "implied_value": 10663693,
      "implied_value_usd": 10663693,
      "value_score": 38.1,
      "signal_score": 33.8,
      "score": 37,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 1,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $1.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $1.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 8,
      "farm_time_minutes": 80
    },
    {
      "rank": 51,
      "name": "Reti Pooling",
      "slug": "reti-pooling",
      "category": "Staking Pool",
      "chains": [
        "Algorand"
      ],
      "tvl": 65254391,
      "tvl_usd": 65254391,
      "change_7d": -10.69,
      "age_days": 659,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.947,
      "maturity": 0.841,
      "breadth": 1,
      "implied_value": 10623439,
      "implied_value_usd": 10623439,
      "value_score": 38,
      "signal_score": 28.8,
      "score": 35,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 52,
      "name": "Gami Labs",
      "slug": "gami-labs",
      "category": "Risk Curators",
      "chains": [
        "Stellar",
        "Ethereum",
        "Base",
        "Flare",
        "Avalanche",
        "Robinhood Chain",
        "Hemi"
      ],
      "tvl": 63109489,
      "tvl_usd": 63109489,
      "change_7d": 9.03,
      "age_days": 169,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.045,
      "maturity": 0.662,
      "breadth": 1.1,
      "implied_value": 9821801,
      "implied_value_usd": 9821801,
      "value_score": 36.7,
      "signal_score": 50,
      "score": 41,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 53,
      "name": "Solv Strategies",
      "slug": "solv-strategies",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Binance",
        "Avalanche",
        "Ethereum",
        "Berachain",
        "BOB"
      ],
      "tvl": 56603770,
      "tvl_usd": 56603770,
      "change_7d": -5.04,
      "age_days": 557,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.975,
      "maturity": 0.803,
      "breadth": 1.08,
      "implied_value": 9794691,
      "implied_value_usd": 9794691,
      "value_score": 36.7,
      "signal_score": 47.5,
      "score": 40,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 54,
      "name": "Arrakis Modular",
      "slug": "arrakis-modular",
      "category": "Liquidity Manager",
      "chains": [
        "Ethereum",
        "Base",
        "Arbitrum",
        "Plasma",
        "Robinhood Chain",
        "Binance"
      ],
      "tvl": 48488073,
      "tvl_usd": 48488073,
      "change_7d": -9.91,
      "age_days": 752,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.95,
      "maturity": 0.875,
      "breadth": 1.1,
      "implied_value": 9071196,
      "implied_value_usd": 9071196,
      "value_score": 35.5,
      "signal_score": 48.8,
      "score": 39,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 55,
      "name": "Project X",
      "slug": "project-x",
      "category": "Dexs",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl": 34354598,
      "tvl_usd": 34354598,
      "change_7d": -2.44,
      "age_days": 486,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.988,
      "maturity": 0.778,
      "breadth": 1,
      "implied_value": 9023845,
      "implied_value_usd": 9023845,
      "value_score": 35.4,
      "signal_score": 23.8,
      "score": 32,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 56,
      "name": "Tulipa Capital",
      "slug": "tulipa-capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Base",
        "Berachain",
        "Avalanche",
        "BOB",
        "Binance",
        "Monad",
        "TAC"
      ],
      "tvl": 52404471,
      "tvl_usd": 52404471,
      "change_7d": -9.35,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.953,
      "maturity": 0.798,
      "breadth": 1.1,
      "implied_value": 8974473,
      "implied_value_usd": 8974473,
      "value_score": 35.3,
      "signal_score": 47.5,
      "score": 39,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 57,
      "name": "Shift DeFi",
      "slug": "shift-defi",
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "tvl": 47599147,
      "tvl_usd": 47599147,
      "change_7d": 4448.47,
      "age_days": 45,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 1.6,
      "maturity": 0.616,
      "breadth": 1,
      "implied_value": 8966897,
      "implied_value_usd": 8966897,
      "value_score": 35.3,
      "signal_score": 32.5,
      "score": 34,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 58,
      "name": "Zircuit Staking",
      "slug": "zircuit-staking",
      "category": "Farm",
      "chains": [
        "Ethereum",
        "Zircuit"
      ],
      "tvl": 44375067,
      "tvl_usd": 44375067,
      "change_7d": -17.05,
      "age_days": 985,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.915,
      "maturity": 0.96,
      "breadth": 1.02,
      "implied_value": 8129638,
      "implied_value_usd": 8129638,
      "value_score": 33.7,
      "signal_score": 30,
      "score": 33,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 59,
      "name": "XRPL DEX",
      "slug": "xrpl-dex",
      "category": "Dexs",
      "chains": [
        "Ripple"
      ],
      "tvl": 27708356,
      "tvl_usd": 27708356,
      "change_7d": -12.46,
      "age_days": 842,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.938,
      "maturity": 0.908,
      "breadth": 1,
      "implied_value": 8064541,
      "implied_value_usd": 8064541,
      "value_score": 33.6,
      "signal_score": 30,
      "score": 33,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 60,
      "name": "Yuzu Money",
      "slug": "yuzu-money",
      "category": "Yield",
      "chains": [
        "Plasma",
        "Monad",
        "Ethereum"
      ],
      "tvl": 57346091,
      "tvl_usd": 57346091,
      "change_7d": -9.05,
      "age_days": 365,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 0.955,
      "maturity": 0.733,
      "breadth": 1.04,
      "implied_value": 7975756,
      "implied_value_usd": 7975756,
      "value_score": 33.4,
      "signal_score": 41.3,
      "score": 36,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 61,
      "name": "Re7 Labs",
      "slug": "re7-labs",
      "category": "Risk Curators",
      "chains": [
        "World Chain",
        "Ethereum",
        "Starknet",
        "Avalanche",
        "Optimism",
        "Base",
        "Plume Mainnet",
        "Linea",
        "Binance",
        "Sonic",
        "Unichain",
        "TAC",
        "BOB",
        "Berachain",
        "Arc",
        "Polygon",
        "Plasma"
      ],
      "tvl": 46889655,
      "tvl_usd": 46889655,
      "change_7d": -13.91,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.93,
      "maturity": 0.798,
      "breadth": 1.1,
      "implied_value": 7838004,
      "implied_value_usd": 7838004,
      "value_score": 33.1,
      "signal_score": 48.8,
      "score": 38,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 62,
      "name": "Arcus Perps",
      "slug": "arcus-perps",
      "category": "Derivatives",
      "chains": [
        "Robinhood Chain"
      ],
      "tvl": 60151458,
      "tvl_usd": 60151458,
      "change_7d": -5.82,
      "age_days": 127,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.971,
      "maturity": 0.646,
      "breadth": 1,
      "implied_value": 7722534,
      "implied_value_usd": 7722534,
      "value_score": 32.9,
      "signal_score": 18.8,
      "score": 29,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 65
    },
    {
      "rank": 63,
      "name": "AZverse Perps",
      "slug": "azverse-perps",
      "category": "Derivatives",
      "chains": [
        "Arbitrum",
        "Binance",
        "Ethereum",
        "Bitcoin",
        "Berachain"
      ],
      "tvl": 51982966,
      "tvl_usd": 51982966,
      "change_7d": 0.14,
      "age_days": 106,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.001,
      "maturity": 0.639,
      "breadth": 1.08,
      "implied_value": 7341022,
      "implied_value_usd": 7341022,
      "value_score": 32.1,
      "signal_score": 43.8,
      "score": 36,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 65
    },
    {
      "rank": 64,
      "name": "Exponent Yield Exchange",
      "slug": "exponent-yield-exchange",
      "category": "Yield",
      "chains": [
        "Solana"
      ],
      "tvl": 45177163,
      "tvl_usd": 45177163,
      "change_7d": -1.32,
      "age_days": 649,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 0.993,
      "maturity": 0.837,
      "breadth": 1,
      "implied_value": 7175390,
      "implied_value_usd": 7175390,
      "value_score": 31.7,
      "signal_score": 23.8,
      "score": 29,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 65,
      "name": "Firelight",
      "slug": "firelight",
      "category": "Insurance",
      "chains": [
        "Flare"
      ],
      "tvl": 51272081,
      "tvl_usd": 51272081,
      "change_7d": -14.41,
      "age_days": 340,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.928,
      "maturity": 0.724,
      "breadth": 1,
      "implied_value": 7048859,
      "implied_value_usd": 7048859,
      "value_score": 31.4,
      "signal_score": 22.5,
      "score": 29,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 66,
      "name": "Mezo Earn",
      "slug": "mezo-earn",
      "category": "Governance Incentives",
      "chains": [
        "Mezo"
      ],
      "tvl": 53638061,
      "tvl_usd": 53638061,
      "change_7d": -12.22,
      "age_days": 186,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.939,
      "maturity": 0.668,
      "breadth": 1,
      "implied_value": 6881545,
      "implied_value_usd": 6881545,
      "value_score": 31,
      "signal_score": 22.5,
      "score": 28,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": true,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 67,
      "name": "Loopscale Lending",
      "slug": "loopscale-lending",
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "tvl": 70960213,
      "tvl_usd": 70960213,
      "change_7d": -14.11,
      "age_days": 480,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.929,
      "maturity": 0.775,
      "breadth": 1,
      "implied_value": 6750225,
      "implied_value_usd": 6750225,
      "value_score": 30.7,
      "signal_score": 28.8,
      "score": 30,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 0.05,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $0.05 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $0.05 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $0.05 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 0.4,
      "farm_time_minutes": 80
    },
    {
      "rank": 68,
      "name": "Vishwa",
      "slug": "vishwa",
      "category": "Anchor BTC",
      "chains": [
        "Bitcoin",
        "Sui"
      ],
      "tvl": 45307916,
      "tvl_usd": 45307916,
      "change_7d": -10.64,
      "age_days": 418,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.947,
      "maturity": 0.753,
      "breadth": 1.02,
      "implied_value": 6737309,
      "implied_value_usd": 6737309,
      "value_score": 30.7,
      "signal_score": 30,
      "score": 30,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.5,
      "farm_time_minutes": 65
    },
    {
      "rank": 69,
      "name": "Noon",
      "slug": "noon",
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Sophon",
        "zkSync Era",
        "TAC"
      ],
      "tvl": 38329220,
      "tvl_usd": 38329220,
      "change_7d": 1.14,
      "age_days": 649,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 1.006,
      "maturity": 0.837,
      "breadth": 1.06,
      "implied_value": 6532809,
      "implied_value_usd": 6532809,
      "value_score": 30.2,
      "signal_score": 42.5,
      "score": 34,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 70,
      "name": "UltraYield Curator",
      "slug": "ultrayield-curator",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Hyperliquid L1",
        "Etherlink",
        "Base",
        "Monad",
        "Plasma",
        "Plume Mainnet",
        "TAC",
        "Linea",
        "Arbitrum",
        "Optimism"
      ],
      "tvl": 40359035,
      "tvl_usd": 40359035,
      "change_7d": -10.36,
      "age_days": 386,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.948,
      "maturity": 0.741,
      "breadth": 1.1,
      "implied_value": 6381063,
      "implied_value_usd": 6381063,
      "value_score": 29.8,
      "signal_score": 48.8,
      "score": 35,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 71,
      "name": "Makina",
      "slug": "makina",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Base"
      ],
      "tvl": 38711093,
      "tvl_usd": 38711093,
      "change_7d": -0.07,
      "age_days": 374,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1,
      "maturity": 0.737,
      "breadth": 1.02,
      "implied_value": 5948169,
      "implied_value_usd": 5948169,
      "value_score": 28.7,
      "signal_score": 30,
      "score": 29,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 72,
      "name": "Flux Finance",
      "slug": "flux-finance",
      "category": "Lending",
      "chains": [
        "Ethereum"
      ],
      "tvl": 43614505,
      "tvl_usd": 43614505,
      "change_7d": -0.06,
      "age_days": 1368,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 1,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 5755480,
      "implied_value_usd": 5755480,
      "value_score": 28.2,
      "signal_score": 36.3,
      "score": 31,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 8,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $8.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $8.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 64,
      "farm_time_minutes": 80
    },
    {
      "rank": 73,
      "name": "BounceBit Prime",
      "slug": "bouncebit-prime",
      "category": "Basis Trading",
      "chains": [
        "Binance",
        "Ethereum"
      ],
      "tvl": 11443356,
      "tvl_usd": 11443356,
      "change_7d": 0.02,
      "age_days": 369,
      "comparable": 0.654,
      "comparable_peers": 7,
      "growth": 1,
      "maturity": 0.735,
      "breadth": 1.02,
      "implied_value": 5609615,
      "implied_value_usd": 5609615,
      "value_score": 27.7,
      "signal_score": 36.3,
      "score": 30,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset",
          "why": "Base interaction; volume counts",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold 4+ weeks and let yield accrue",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset in lending or LP on the same chain",
          "why": "Multi-contract usage",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol's second product (savings / second asset) if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Mint / buy a variable amount (e.g. $142) of the yield-bearing asset. Why it counts: Base interaction; volume counts. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and let yield accrue. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset in lending or LP on the same chain. Why it counts: Multi-contract usage. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Add a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Try the protocol's second product (savings / second asset) if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 48,
      "farm_time_minutes": 65
    },
    {
      "rank": 74,
      "name": "vfat.io",
      "slug": "vfat.io",
      "category": "Yield Aggregator",
      "chains": [
        "Base",
        "Ethereum",
        "Hyperliquid L1",
        "Robinhood Chain",
        "Arbitrum",
        "Monad",
        "Binance",
        "Optimism",
        "Avalanche",
        "Polygon",
        "Arc",
        "Unichain",
        "Ink",
        "Sonic",
        "Hemi",
        "Cronos",
        "Elysium Kinetiq",
        "Celo",
        "Linea",
        "Plasma",
        "Katana",
        "Berachain",
        "World Chain",
        "Mantle",
        "Peaq",
        "MegaETH",
        "Pulse",
        "Soneium",
        "Fraxtal",
        "Scroll",
        "Mode",
        "BOT Chain",
        "Tempo",
        "Telos",
        "Etherlink",
        "MetalL2",
        "ZetaChain",
        "Fantom",
        "Lisk"
      ],
      "tvl": 28071625,
      "tvl_usd": 28071625,
      "change_7d": -11.1,
      "age_days": 914,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.944,
      "maturity": 0.934,
      "breadth": 1.1,
      "implied_value": 5571768,
      "implied_value_usd": 5571768,
      "value_score": 27.6,
      "signal_score": 55,
      "score": 36,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 75,
      "name": "3F",
      "slug": "3f",
      "category": "Leveraged Farming",
      "chains": [
        "Ethereum"
      ],
      "tvl": 40368186,
      "tvl_usd": 40368186,
      "change_7d": -0.04,
      "age_days": 173,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1,
      "maturity": 0.663,
      "breadth": 1,
      "implied_value": 5475725,
      "implied_value_usd": 5475725,
      "value_score": 27.3,
      "signal_score": 13.8,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 76,
      "name": "Apex Omni",
      "slug": "apex-omni",
      "category": "Derivatives",
      "chains": [
        "Arbitrum",
        "Ethereum",
        "Base",
        "Binance",
        "Mantle"
      ],
      "tvl": 26834758,
      "tvl_usd": 26834758,
      "change_7d": -1.26,
      "age_days": 870,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.994,
      "maturity": 0.918,
      "breadth": 1.08,
      "implied_value": 5407185,
      "implied_value_usd": 5407185,
      "value_score": 27.1,
      "signal_score": 48.8,
      "score": 34,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 65
    },
    {
      "rank": 77,
      "name": "Felix Vaults",
      "slug": "felix-vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl": 31906510,
      "tvl_usd": 31906510,
      "change_7d": 5.33,
      "age_days": 535,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.027,
      "maturity": 0.795,
      "breadth": 1,
      "implied_value": 5330258,
      "implied_value_usd": 5330258,
      "value_score": 26.9,
      "signal_score": 36.3,
      "score": 30,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 70
    },
    {
      "rank": 78,
      "name": "Plasma One",
      "slug": "plasma-one",
      "category": "Crypto Card Issuer",
      "chains": [
        "Plasma"
      ],
      "tvl": 31926318,
      "tvl_usd": 31926318,
      "change_7d": 0.2,
      "age_days": null,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.001,
      "maturity": 0.8,
      "breadth": 1,
      "implied_value": 5230271,
      "implied_value_usd": 5230271,
      "value_score": 26.6,
      "signal_score": 30,
      "score": 28,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 79,
      "name": "Mantle Restaking",
      "slug": "mantle-restaking",
      "category": "Liquid Restaking",
      "chains": [
        "Ethereum"
      ],
      "tvl": 30980107,
      "tvl_usd": 30980107,
      "change_7d": -13.66,
      "age_days": 731,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.932,
      "maturity": 0.867,
      "breadth": 1,
      "implied_value": 5119555,
      "implied_value_usd": 5119555,
      "value_score": 26.3,
      "signal_score": 30,
      "score": 27,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 80,
      "name": "Agni Finance",
      "slug": "agni-finance",
      "category": "Dexs",
      "chains": [
        "Mantle"
      ],
      "tvl": 15126696,
      "tvl_usd": 15126696,
      "change_7d": -4.1,
      "age_days": 1212,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.98,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 5067290,
      "implied_value_usd": 5067290,
      "value_score": 26.1,
      "signal_score": 36.3,
      "score": 29,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 81,
      "name": "Origami Finance",
      "slug": "origami-finance",
      "category": "Leveraged Farming",
      "chains": [
        "Ethereum",
        "Plasma",
        "Berachain"
      ],
      "tvl": 28834258,
      "tvl_usd": 28834258,
      "change_7d": -27.59,
      "age_days": 915,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.862,
      "maturity": 0.934,
      "breadth": 1.04,
      "implied_value": 4940541,
      "implied_value_usd": 4940541,
      "value_score": 25.7,
      "signal_score": 36.3,
      "score": 29,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 82,
      "name": "Plasma Saving Vaults",
      "slug": "plasma-saving-vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Plasma"
      ],
      "tvl": 31744697,
      "tvl_usd": 31744697,
      "change_7d": 0.24,
      "age_days": 414,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.001,
      "maturity": 0.751,
      "breadth": 1,
      "implied_value": 4884348,
      "implied_value_usd": 4884348,
      "value_score": 25.5,
      "signal_score": 30,
      "score": 27,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 70
    },
    {
      "rank": 83,
      "name": "Anemoy Capital",
      "slug": "anemoy-capital",
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Base",
        "Celo"
      ],
      "tvl": 27927845,
      "tvl_usd": 27927845,
      "change_7d": -72.71,
      "age_days": 705,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 0.7,
      "maturity": 0.858,
      "breadth": 1.04,
      "implied_value": 4794607,
      "implied_value_usd": 4794607,
      "value_score": 25.2,
      "signal_score": 30,
      "score": 27,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 32,
      "farm_time_minutes": 75
    },
    {
      "rank": 84,
      "name": "JPool",
      "slug": "jpool",
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "tvl": 99134763,
      "tvl_usd": 99134763,
      "change_7d": -11.5,
      "age_days": 1778,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.942,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 4671636,
      "implied_value_usd": 4671636,
      "value_score": 24.8,
      "signal_score": 41.3,
      "score": 30,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 85,
      "name": "Bitlayer YBTC Family",
      "slug": "bitlayer-ybtc-family",
      "category": "Anchor BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "tvl": 27174703,
      "tvl_usd": 27174703,
      "change_7d": -10.49,
      "age_days": 723,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.948,
      "maturity": 0.864,
      "breadth": 1.02,
      "implied_value": 4642765,
      "implied_value_usd": 4642765,
      "value_score": 24.7,
      "signal_score": 30,
      "score": 26,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 86,
      "name": "D2 Finance",
      "slug": "d2-finance",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Hyperliquid L1",
        "Arbitrum",
        "Base",
        "Ethereum",
        "Robinhood Chain",
        "Berachain",
        "Optimism"
      ],
      "tvl": 22590871,
      "tvl_usd": 22590871,
      "change_7d": -3.94,
      "age_days": 862,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.98,
      "maturity": 0.915,
      "breadth": 1.1,
      "implied_value": 4559327,
      "implied_value_usd": 4559327,
      "value_score": 24.4,
      "signal_score": 48.8,
      "score": 32,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 87,
      "name": "Project 0",
      "slug": "project-0",
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "tvl": 48867055,
      "tvl_usd": 48867055,
      "change_7d": -9.85,
      "age_days": 325,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.951,
      "maturity": 0.719,
      "breadth": 1,
      "implied_value": 4407714,
      "implied_value_usd": 4407714,
      "value_score": 23.9,
      "signal_score": 17.5,
      "score": 22,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 0.05,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $0.05 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $0.05 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $0.05 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 0.4,
      "farm_time_minutes": 80
    },
    {
      "rank": 88,
      "name": "Lulo",
      "slug": "lulo",
      "category": "Yield Aggregator",
      "chains": [
        "Solana"
      ],
      "tvl": 24457058,
      "tvl_usd": 24457058,
      "change_7d": -4.79,
      "age_days": 819,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.976,
      "maturity": 0.899,
      "breadth": 1,
      "implied_value": 4391139,
      "implied_value_usd": 4391139,
      "value_score": 23.8,
      "signal_score": 30,
      "score": 26,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 89,
      "name": "Current",
      "slug": "current",
      "category": "Lending",
      "chains": [
        "Sui"
      ],
      "tvl": 49631964,
      "tvl_usd": 49631964,
      "change_7d": -7.82,
      "age_days": 228,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.961,
      "maturity": 0.683,
      "breadth": 1,
      "implied_value": 4301560,
      "implied_value_usd": 4301560,
      "value_score": 23.5,
      "signal_score": 17.5,
      "score": 22,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 0.2,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 0.2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 0.1,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $0.20 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $0.20 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $0.10 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $0.10 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 0.8,
      "farm_time_minutes": 80
    },
    {
      "rank": 90,
      "name": "Hylo Protocol",
      "slug": "hylo-protocol",
      "category": "Dual-Token Stablecoin",
      "chains": [
        "Solana"
      ],
      "tvl": 29173196,
      "tvl_usd": 29173196,
      "change_7d": -15.31,
      "age_days": 473,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.923,
      "maturity": 0.773,
      "breadth": 1,
      "implied_value": 4258978,
      "implied_value_usd": 4258978,
      "value_score": 23.3,
      "signal_score": 17.5,
      "score": 22,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.05 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.25,
      "farm_time_minutes": 65
    },
    {
      "rank": 91,
      "name": "BisonFi",
      "slug": "bisonfi",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl": 20001683,
      "tvl_usd": 20001683,
      "change_7d": -3.09,
      "age_days": 80,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.985,
      "maturity": 0.629,
      "breadth": 1,
      "implied_value": 4237644,
      "implied_value_usd": 4237644,
      "value_score": 23.2,
      "signal_score": 13.8,
      "score": 20,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 92,
      "name": "Decibel",
      "slug": "decibel",
      "category": "Derivatives",
      "chains": [
        "Aptos"
      ],
      "tvl": 29253135,
      "tvl_usd": 29253135,
      "change_7d": 0.22,
      "age_days": 261,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.001,
      "maturity": 0.695,
      "breadth": 1,
      "implied_value": 4165806,
      "implied_value_usd": 4165806,
      "value_score": 23,
      "signal_score": 23.8,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 0.2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $0.20 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.7,
      "farm_time_minutes": 65
    },
    {
      "rank": 93,
      "name": "August Digital",
      "slug": "august-digital",
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum"
      ],
      "tvl": 22373995,
      "tvl_usd": 22373995,
      "change_7d": 77.98,
      "age_days": 73,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.39,
      "maturity": 0.627,
      "breadth": 1.02,
      "implied_value": 4066424,
      "implied_value_usd": 4066424,
      "value_score": 22.6,
      "signal_score": 38.8,
      "score": 27,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 94,
      "name": "Zoo Finance",
      "slug": "zoo-finance",
      "category": "Yield",
      "chains": [
        "Binance",
        "Story",
        "Sei",
        "Arbitrum",
        "Base",
        "Berachain"
      ],
      "tvl": 24557589,
      "tvl_usd": 24557589,
      "change_7d": -13.19,
      "age_days": 642,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 0.934,
      "maturity": 0.835,
      "breadth": 1.1,
      "implied_value": 4021702,
      "implied_value_usd": 4021702,
      "value_score": 22.4,
      "signal_score": 42.5,
      "score": 28,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 0.3,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 0.6,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.3,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $0.30 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $0.60 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.30 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.1,
      "farm_time_minutes": 60
    },
    {
      "rank": 95,
      "name": "Tempo Stablecoin Dex",
      "slug": "tempo-stablecoin-dex",
      "category": "Dexs",
      "chains": [
        "Tempo"
      ],
      "tvl": 17043713,
      "tvl_usd": 17043713,
      "change_7d": 1.78,
      "age_days": 226,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 1.009,
      "maturity": 0.683,
      "breadth": 1,
      "implied_value": 4013957,
      "implied_value_usd": 4013957,
      "value_score": 22.4,
      "signal_score": 23.8,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 96,
      "name": "Theo Network thBill",
      "slug": "theo-network-thbill",
      "category": "RWA",
      "chains": [
        "Stable",
        "Ethereum",
        "Arbitrum",
        "Base",
        "Monad",
        "Solana"
      ],
      "tvl": 11810283,
      "tvl_usd": 11810283,
      "change_7d": 94.01,
      "age_days": 430,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1.47,
      "maturity": 0.757,
      "breadth": 1.1,
      "implied_value": 3976131,
      "implied_value_usd": 3976131,
      "value_score": 22.2,
      "signal_score": 61.3,
      "score": 34,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 32,
      "farm_time_minutes": 75
    },
    {
      "rank": 97,
      "name": "CommunityV3",
      "slug": "communityv3",
      "category": "Dexs",
      "chains": [
        "Ethereum"
      ],
      "tvl": 17407286,
      "tvl_usd": 17407286,
      "change_7d": 18.22,
      "age_days": 26,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 1.091,
      "maturity": 0.609,
      "breadth": 1,
      "implied_value": 3959128,
      "implied_value_usd": 3959128,
      "value_score": 22.1,
      "signal_score": 26.3,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 98,
      "name": "Chain Fusion",
      "slug": "chain-fusion",
      "category": "Decentralized BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "tvl": 20121715,
      "tvl_usd": 20121715,
      "change_7d": -9.42,
      "age_days": 1059,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.953,
      "maturity": 0.987,
      "breadth": 1.02,
      "implied_value": 3948254,
      "implied_value_usd": 3948254,
      "value_score": 22.1,
      "signal_score": 36.3,
      "score": 26,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 99,
      "name": "FstSwap",
      "slug": "fstswap",
      "category": "Dexs",
      "chains": [
        "Binance"
      ],
      "tvl": 11751516,
      "tvl_usd": 11751516,
      "change_7d": -7.08,
      "age_days": 1516,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.965,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 3876844,
      "implied_value_usd": 3876844,
      "value_score": 21.8,
      "signal_score": 36.3,
      "score": 26,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 0.3,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 0.6,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.3,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.3,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $0.30 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $0.60 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.30 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.30 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.1,
      "farm_time_minutes": 60
    },
    {
      "rank": 100,
      "name": "Neutral Trade",
      "slug": "neutral-trade",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana",
        "Robinhood Chain",
        "Ethereum",
        "Monad"
      ],
      "tvl": 21380669,
      "tvl_usd": 21380669,
      "change_7d": -4.27,
      "age_days": 691,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.979,
      "maturity": 0.852,
      "breadth": 1.06,
      "implied_value": 3867737,
      "implied_value_usd": 3867737,
      "value_score": 21.8,
      "signal_score": 36.3,
      "score": 26,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 101,
      "name": "Y10K Capital",
      "slug": "y10k-capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Monad",
        "Sei"
      ],
      "tvl": 28339301,
      "tvl_usd": 28339301,
      "change_7d": -2.41,
      "age_days": 122,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.988,
      "maturity": 0.645,
      "breadth": 1.04,
      "implied_value": 3839456,
      "implied_value_usd": 3839456,
      "value_score": 21.6,
      "signal_score": 26.3,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 102,
      "name": "Manifest Trade",
      "slug": "manifest-trade",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl": 9084105,
      "tvl_usd": 9084105,
      "change_7d": 73.65,
      "age_days": 731,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 1.368,
      "maturity": 0.867,
      "breadth": 1,
      "implied_value": 3685635,
      "implied_value_usd": 3685635,
      "value_score": 21,
      "signal_score": 48.8,
      "score": 29,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 103,
      "name": "Mellow Restaking",
      "slug": "mellow-restaking",
      "category": "Liquid Restaking",
      "chains": [
        "Ethereum",
        "Binance",
        "Fraxtal",
        "Lisk",
        "Monad"
      ],
      "tvl": 19109266,
      "tvl_usd": 19109266,
      "change_7d": -12.48,
      "age_days": 886,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.938,
      "maturity": 0.924,
      "breadth": 1.08,
      "implied_value": 3656210,
      "implied_value_usd": 3656210,
      "value_score": 20.9,
      "signal_score": 48.8,
      "score": 29,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 104,
      "name": "Stellar DEX",
      "slug": "stellar-dex",
      "category": "Dexs",
      "chains": [
        "Stellar"
      ],
      "tvl": 13370320,
      "tvl_usd": 13370320,
      "change_7d": -4.1,
      "age_days": 528,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.979,
      "maturity": 0.793,
      "breadth": 1,
      "implied_value": 3551175,
      "implied_value_usd": 3551175,
      "value_score": 20.4,
      "signal_score": 23.8,
      "score": 21,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 105,
      "name": "marginfi Lending",
      "slug": "marginfi-lending",
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "tvl": 27713022,
      "tvl_usd": 27713022,
      "change_7d": -11.99,
      "age_days": 1361,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.94,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 3438860,
      "implied_value_usd": 3438860,
      "value_score": 19.9,
      "signal_score": 36.3,
      "score": 25,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 0.05,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $0.05 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $0.05 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $0.05 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 0.4,
      "farm_time_minutes": 80
    },
    {
      "rank": 106,
      "name": "Avant avETH",
      "slug": "avant-aveth",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum"
      ],
      "tvl": 23890230,
      "tvl_usd": 23890230,
      "change_7d": -12.92,
      "age_days": 386,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.935,
      "maturity": 0.741,
      "breadth": 1,
      "implied_value": 3387467,
      "implied_value_usd": 3387467,
      "value_score": 19.6,
      "signal_score": 23.8,
      "score": 21,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 107,
      "name": "Estate Protocol",
      "slug": "estate-protocol",
      "category": "RWA",
      "chains": [
        "Arbitrum"
      ],
      "tvl": 13945568,
      "tvl_usd": 13945568,
      "change_7d": null,
      "age_days": 766,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1,
      "maturity": 0.88,
      "breadth": 1,
      "implied_value": 3374127,
      "implied_value_usd": 3374127,
      "value_score": 19.6,
      "signal_score": 36.3,
      "score": 25,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2,
      "farm_time_minutes": 75
    },
    {
      "rank": 108,
      "name": "Mystic Finance Lending",
      "slug": "mystic-finance-lending",
      "category": "Lending",
      "chains": [
        "Flare",
        "Citrea",
        "Plume Mainnet"
      ],
      "tvl": 30236632,
      "tvl_usd": 30236632,
      "change_7d": -4.61,
      "age_days": 584,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.977,
      "maturity": 0.813,
      "breadth": 1.04,
      "implied_value": 3298309,
      "implied_value_usd": 3298309,
      "value_score": 19.2,
      "signal_score": 36.3,
      "score": 24,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 1,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $1.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $1.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 8,
      "farm_time_minutes": 80
    },
    {
      "rank": 109,
      "name": "StackingDAO",
      "slug": "stackingdao",
      "category": "Liquid Staking",
      "chains": [
        "Stacks"
      ],
      "tvl": 68128093,
      "tvl_usd": 68128093,
      "change_7d": -8.97,
      "age_days": 1061,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.955,
      "maturity": 0.988,
      "breadth": 1,
      "implied_value": 3213190,
      "implied_value_usd": 3213190,
      "value_score": 18.8,
      "signal_score": 35,
      "score": 24,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 110,
      "name": "NUVA",
      "slug": "nuva",
      "category": "Yield",
      "chains": [
        "Provenance",
        "Ethereum"
      ],
      "tvl": 15864571,
      "tvl_usd": 15864571,
      "change_7d": 160.8,
      "age_days": 130,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 1.6,
      "maturity": 0.647,
      "breadth": 1.02,
      "implied_value": 3201946,
      "implied_value_usd": 3201946,
      "value_score": 18.7,
      "signal_score": 38.8,
      "score": 25,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 111,
      "name": "GMX Solana",
      "slug": "gmx-solana",
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "tvl": 22620052,
      "tvl_usd": 22620052,
      "change_7d": -4.59,
      "age_days": 295,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.977,
      "maturity": 0.708,
      "breadth": 1,
      "implied_value": 3200036,
      "implied_value_usd": 3200036,
      "value_score": 18.7,
      "signal_score": 17.5,
      "score": 18,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 65
    },
    {
      "rank": 112,
      "name": "RIF ON CHAIN",
      "slug": "rif-on-chain",
      "category": "Dual-Token Stablecoin",
      "chains": [
        "RSK"
      ],
      "tvl": 16676100,
      "tvl_usd": 16676100,
      "change_7d": -9.72,
      "age_days": 1037,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.951,
      "maturity": 0.979,
      "breadth": 1,
      "implied_value": 3176913,
      "implied_value_usd": 3176913,
      "value_score": 18.6,
      "signal_score": 30,
      "score": 22,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 65
    },
    {
      "rank": 113,
      "name": "Adrastea Validator",
      "slug": "adrastea-validator",
      "category": "Staking Pool",
      "chains": [
        "Solana"
      ],
      "tvl": 22106682,
      "tvl_usd": 22106682,
      "change_7d": -16.71,
      "age_days": 425,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.916,
      "maturity": 0.755,
      "breadth": 1,
      "implied_value": 3130176,
      "implied_value_usd": 3130176,
      "value_score": 18.4,
      "signal_score": 17.5,
      "score": 18,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 114,
      "name": "Phoenix Perp",
      "slug": "phoenix-perp",
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "tvl": 22522562,
      "tvl_usd": 22522562,
      "change_7d": -2.62,
      "age_days": 231,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.987,
      "maturity": 0.684,
      "breadth": 1,
      "implied_value": 3111986,
      "implied_value_usd": 3111986,
      "value_score": 18.3,
      "signal_score": 17.5,
      "score": 18,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 65
    },
    {
      "rank": 115,
      "name": "Flowdesk",
      "slug": "flowdesk",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl": 28044836,
      "tvl_usd": 28044836,
      "change_7d": -27.65,
      "age_days": 73,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.862,
      "maturity": 0.627,
      "breadth": 1,
      "implied_value": 3098286,
      "implied_value_usd": 3098286,
      "value_score": 18.2,
      "signal_score": 7.5,
      "score": 15,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 116,
      "name": "Gamma Research",
      "slug": "gamma-research",
      "category": "Risk Curators",
      "chains": [
        "Monad"
      ],
      "tvl": 21709938,
      "tvl_usd": 21709938,
      "change_7d": 21.29,
      "age_days": 72,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.106,
      "maturity": 0.626,
      "breadth": 1,
      "implied_value": 3077665,
      "implied_value_usd": 3077665,
      "value_score": 18.1,
      "signal_score": 32.5,
      "score": 22,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 70
    },
    {
      "rank": 117,
      "name": "Felix CDP",
      "slug": "felix-cdp",
      "category": "CDP",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl": 18895180,
      "tvl_usd": 18895180,
      "change_7d": -10.39,
      "age_days": 585,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.948,
      "maturity": 0.814,
      "breadth": 1,
      "implied_value": 2981945,
      "implied_value_usd": 2981945,
      "value_score": 17.6,
      "signal_score": 23.8,
      "score": 19,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 118,
      "name": "Steer Protocol",
      "slug": "steer-protocol",
      "category": "Liquidity Manager",
      "chains": [
        "Binance",
        "Katana",
        "Base",
        "Flare",
        "Ethereum",
        "Bittensor EVM",
        "Polygon",
        "Manta",
        "Nibiru",
        "Robinhood Chain",
        "Avalanche",
        "Metis",
        "Mode",
        "Arbitrum",
        "Linea",
        "Hyperliquid L1",
        "Sonic",
        "Zircuit",
        "Sei",
        "Optimism",
        "Celo",
        "Scroll",
        "RSK",
        "Berachain",
        "X Layer",
        "Mantle",
        "Telos",
        "Fantom",
        "Filecoin",
        "Unichain",
        "ApeChain",
        "Taiko",
        "zkLink",
        "Evmos",
        "ThunderCore",
        "Kava",
        "Polygon zkEVM",
        "Astar",
        "Blast",
        "Moonbeam",
        "ZetaChain",
        "Hemi",
        "Saga",
        "Ronin",
        "Soneium"
      ],
      "tvl": 13740727,
      "tvl_usd": 13740727,
      "change_7d": -7.72,
      "age_days": 1264,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.961,
      "maturity": 1,
      "breadth": 1.1,
      "implied_value": 2972639,
      "implied_value_usd": 2972639,
      "value_score": 17.5,
      "signal_score": 61.3,
      "score": 31,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 119,
      "name": "Waterline",
      "slug": "waterline",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl": 22598710,
      "tvl_usd": 22598710,
      "change_7d": 5.03,
      "age_days": 72,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.025,
      "maturity": 0.626,
      "breadth": 1,
      "implied_value": 2968237,
      "implied_value_usd": 2968237,
      "value_score": 17.5,
      "signal_score": 26.3,
      "score": 20,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 120,
      "name": "Templar Lending",
      "slug": "templar-lending",
      "category": "Lending",
      "chains": [
        "Stellar",
        "Ethereum",
        "Bitcoin",
        "Near",
        "Zcash",
        "Ripple",
        "Solana",
        "Flare",
        "Doge",
        "Cardano",
        "Litecoin"
      ],
      "tvl": 27210513,
      "tvl_usd": 27210513,
      "change_7d": -5.15,
      "age_days": 459,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.974,
      "maturity": 0.768,
      "breadth": 1.1,
      "implied_value": 2954897,
      "implied_value_usd": 2954897,
      "value_score": 17.4,
      "signal_score": 48.8,
      "score": 27,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 8,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $8.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $8.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 64,
      "farm_time_minutes": 80
    },
    {
      "rank": 121,
      "name": "RISEx",
      "slug": "risex",
      "category": "Derivatives",
      "chains": [
        "RISE"
      ],
      "tvl": 21553525,
      "tvl_usd": 21553525,
      "change_7d": -2.51,
      "age_days": 192,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.987,
      "maturity": 0.67,
      "breadth": 1,
      "implied_value": 2917721,
      "implied_value_usd": 2917721,
      "value_score": 17.2,
      "signal_score": 17.5,
      "score": 17,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 65
    },
    {
      "rank": 122,
      "name": "Hyperbeat Earn",
      "slug": "hyperbeat-earn",
      "category": "Yield Aggregator",
      "chains": [
        "Hyperliquid L1"
      ],
      "tvl": 17615173,
      "tvl_usd": 17615173,
      "change_7d": -4.97,
      "age_days": 565,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.975,
      "maturity": 0.806,
      "breadth": 1,
      "implied_value": 2833699,
      "implied_value_usd": 2833699,
      "value_score": 16.8,
      "signal_score": 23.8,
      "score": 19,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 123,
      "name": "Katana Pre-Launch",
      "slug": "katana-pre-launch",
      "category": "Farm",
      "chains": [
        "Ethereum"
      ],
      "tvl": 17633413,
      "tvl_usd": 17633413,
      "change_7d": -3.13,
      "age_days": 510,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.984,
      "maturity": 0.786,
      "breadth": 1,
      "implied_value": 2792106,
      "implied_value_usd": 2792106,
      "value_score": 16.5,
      "signal_score": 23.8,
      "score": 19,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 124,
      "name": "Paimon",
      "slug": "paimon",
      "category": "RWA",
      "chains": [
        "Binance"
      ],
      "tvl": 14099539,
      "tvl_usd": 14099539,
      "change_7d": 0.01,
      "age_days": 270,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1,
      "maturity": 0.699,
      "breadth": 1,
      "implied_value": 2708951,
      "implied_value_usd": 2708951,
      "value_score": 16,
      "signal_score": 23.8,
      "score": 18,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.3,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.3,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $0.30 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.30 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 1.2,
      "farm_time_minutes": 75
    },
    {
      "rank": 125,
      "name": "Hakutora",
      "slug": "hakutora",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl": 16194180,
      "tvl_usd": 16194180,
      "change_7d": 2.67,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.013,
      "maturity": 0.798,
      "breadth": 1,
      "implied_value": 2680187,
      "implied_value_usd": 2680187,
      "value_score": 15.9,
      "signal_score": 30,
      "score": 20,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 126,
      "name": "9Summits",
      "slug": "9summits",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Avalanche",
        "Base",
        "Unichain"
      ],
      "tvl": 16040161,
      "tvl_usd": 16040161,
      "change_7d": -7.95,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.96,
      "maturity": 0.798,
      "breadth": 1.06,
      "implied_value": 2666534,
      "implied_value_usd": 2666534,
      "value_score": 15.8,
      "signal_score": 36.3,
      "score": 22,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 127,
      "name": "UltraYield Vaults",
      "slug": "ultrayield-vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum"
      ],
      "tvl": 18404824,
      "tvl_usd": 18404824,
      "change_7d": -10.69,
      "age_days": 389,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.947,
      "maturity": 0.742,
      "breadth": 1,
      "implied_value": 2644775,
      "implied_value_usd": 2644775,
      "value_score": 15.6,
      "signal_score": 23.8,
      "score": 18,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 128,
      "name": "DeFindex",
      "slug": "defindex",
      "category": "Yield Aggregator",
      "chains": [
        "Stellar"
      ],
      "tvl": 18508985,
      "tvl_usd": 18508985,
      "change_7d": -1.64,
      "age_days": 276,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.992,
      "maturity": 0.701,
      "breadth": 1,
      "implied_value": 2631891,
      "implied_value_usd": 2631891,
      "value_score": 15.6,
      "signal_score": 17.5,
      "score": 16,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 129,
      "name": "Agua",
      "slug": "agua",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Monad"
      ],
      "tvl": 20194381,
      "tvl_usd": 20194381,
      "change_7d": -4.98,
      "age_days": 103,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.975,
      "maturity": 0.638,
      "breadth": 1.02,
      "implied_value": 2619894,
      "implied_value_usd": 2619894,
      "value_score": 15.5,
      "signal_score": 20,
      "score": 17,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 130,
      "name": "NEMO Trading",
      "slug": "nemo-trading",
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "tvl": 20088275,
      "tvl_usd": 20088275,
      "change_7d": -0.73,
      "age_days": 56,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.996,
      "maturity": 0.62,
      "breadth": 1,
      "implied_value": 2540455,
      "implied_value_usd": 2540455,
      "value_score": 15,
      "signal_score": 13.8,
      "score": 15,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 131,
      "name": "SyncSwap",
      "slug": "syncswap",
      "category": "Dexs",
      "chains": [
        "zkSync Era",
        "Linea",
        "Scroll",
        "Sophon"
      ],
      "tvl": 7266961,
      "tvl_usd": 7266961,
      "change_7d": -8.41,
      "age_days": 1328,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.958,
      "maturity": 1,
      "breadth": 1.06,
      "implied_value": 2523661,
      "implied_value_usd": 2523661,
      "value_score": 14.9,
      "signal_score": 48.8,
      "score": 25,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 0.5,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.5,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $0.50 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.50 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 3.5,
      "farm_time_minutes": 60
    },
    {
      "rank": 132,
      "name": "MetalX Swap",
      "slug": "metalx-swap",
      "category": "Dexs",
      "chains": [
        "Proton"
      ],
      "tvl": 7194753,
      "tvl_usd": 7194753,
      "change_7d": 4.58,
      "age_days": 1685,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 1.023,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 2516928,
      "implied_value_usd": 2516928,
      "value_score": 14.8,
      "signal_score": 42.5,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 133,
      "name": "CatFee Staking Vault",
      "slug": "catfee-staking-vault",
      "category": "Staking Pool",
      "chains": [
        "Tron"
      ],
      "tvl": 16393978,
      "tvl_usd": 16393978,
      "change_7d": -1.96,
      "age_days": 429,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.99,
      "maturity": 0.757,
      "breadth": 1,
      "implied_value": 2512935,
      "implied_value_usd": 2512935,
      "value_score": 14.8,
      "signal_score": 23.8,
      "score": 18,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 134,
      "name": "Perena Vaults",
      "slug": "perena-vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana"
      ],
      "tvl": 17232534,
      "tvl_usd": 17232534,
      "change_7d": -1.19,
      "age_days": 318,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.994,
      "maturity": 0.716,
      "breadth": 1,
      "implied_value": 2509713,
      "implied_value_usd": 2509713,
      "value_score": 14.8,
      "signal_score": 17.5,
      "score": 16,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $0.05 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.25,
      "farm_time_minutes": 70
    },
    {
      "rank": 135,
      "name": "Phase Delegation",
      "slug": "phase-delegation",
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "tvl": 85562471,
      "tvl_usd": 85562471,
      "change_7d": -14.12,
      "age_days": 79,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.929,
      "maturity": 0.629,
      "breadth": 1,
      "implied_value": 2500398,
      "implied_value_usd": 2500398,
      "value_score": 14.7,
      "signal_score": 18.8,
      "score": 16,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 136,
      "name": "Native Credit Pool",
      "slug": "native-credit-pool",
      "category": "Lending",
      "chains": [
        "Morph",
        "Ethereum",
        "Binance",
        "Base",
        "Arbitrum",
        "Robinhood Chain",
        "X Layer"
      ],
      "tvl": 19086720,
      "tvl_usd": 19086720,
      "change_7d": -7.09,
      "age_days": 905,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.965,
      "maturity": 0.931,
      "breadth": 1.1,
      "implied_value": 2487676,
      "implied_value_usd": 2487676,
      "value_score": 14.7,
      "signal_score": 48.8,
      "score": 25,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 8,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $8.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $8.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 64,
      "farm_time_minutes": 80
    },
    {
      "rank": 137,
      "name": "Bucket CDP",
      "slug": "bucket-cdp",
      "category": "CDP",
      "chains": [
        "Sui"
      ],
      "tvl": 12689880,
      "tvl_usd": 12689880,
      "change_7d": -8.78,
      "age_days": 1227,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.956,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 2481993,
      "implied_value_usd": 2481993,
      "value_score": 14.6,
      "signal_score": 36.3,
      "score": 21,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 0.2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $0.20 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.7,
      "farm_time_minutes": 60
    },
    {
      "rank": 138,
      "name": "3Jane Lending",
      "slug": "3jane-lending",
      "category": "Uncollateralized Lending",
      "chains": [
        "Ethereum"
      ],
      "tvl": 14030807,
      "tvl_usd": 14030807,
      "change_7d": 26.3,
      "age_days": 437,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.132,
      "maturity": 0.76,
      "breadth": 1,
      "implied_value": 2467122,
      "implied_value_usd": 2467122,
      "value_score": 14.5,
      "signal_score": 42.5,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 139,
      "name": "Katana DEX",
      "slug": "katana-dex",
      "category": "Dexs",
      "chains": [
        "Ronin"
      ],
      "tvl": 7469630,
      "tvl_usd": 7469630,
      "change_7d": -10.1,
      "age_days": 1833,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.95,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 2425645,
      "implied_value_usd": 2425645,
      "value_score": 14.3,
      "signal_score": 36.3,
      "score": 21,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 140,
      "name": "Goose",
      "slug": "goose",
      "category": "CeDeFi",
      "chains": [
        "Binance",
        "Op_Bnb",
        "Arbitrum",
        "Ethereum"
      ],
      "tvl": 12798539,
      "tvl_usd": 12798539,
      "change_7d": 0.01,
      "age_days": 730,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1,
      "maturity": 0.867,
      "breadth": 1.06,
      "implied_value": 2405402,
      "implied_value_usd": 2405402,
      "value_score": 14.1,
      "signal_score": 48.8,
      "score": 25,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 141,
      "name": "Binaryx Platform",
      "slug": "binaryx-platform",
      "category": "RWA",
      "chains": [
        "Polygon"
      ],
      "tvl": 8993770,
      "tvl_usd": 8993770,
      "change_7d": 0,
      "age_days": 1017,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1,
      "maturity": 0.972,
      "breadth": 1,
      "implied_value": 2402853,
      "implied_value_usd": 2402853,
      "value_score": 14.1,
      "signal_score": 36.3,
      "score": 21,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.4,
      "farm_time_minutes": 75
    },
    {
      "rank": 142,
      "name": "RockSolid Network",
      "slug": "rocksolid-network",
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "tvl": 18161180,
      "tvl_usd": 18161180,
      "change_7d": -14.49,
      "age_days": 374,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 0.928,
      "maturity": 0.737,
      "breadth": 1,
      "implied_value": 2370057,
      "implied_value_usd": 2370057,
      "value_score": 13.9,
      "signal_score": 23.8,
      "score": 17,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 143,
      "name": "Tessera V",
      "slug": "tessera-v",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl": 11128196,
      "tvl_usd": 11128196,
      "change_7d": -3.77,
      "age_days": 77,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.981,
      "maturity": 0.628,
      "breadth": 1,
      "implied_value": 2345456,
      "implied_value_usd": 2345456,
      "value_score": 13.7,
      "signal_score": 13.8,
      "score": 14,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 144,
      "name": "Byreal",
      "slug": "byreal",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl": 8878040,
      "tvl_usd": 8878040,
      "change_7d": -6.92,
      "age_days": 502,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.965,
      "maturity": 0.783,
      "breadth": 1,
      "implied_value": 2296293,
      "implied_value_usd": 2296293,
      "value_score": 13.4,
      "signal_score": 23.8,
      "score": 16,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 145,
      "name": "WEMIX.FI Staking",
      "slug": "wemix.fi-staking",
      "category": "Staking Pool",
      "chains": [
        "WEMIX"
      ],
      "tvl": 11332836,
      "tvl_usd": 11332836,
      "change_7d": -8.87,
      "age_days": 1291,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.956,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 2215559,
      "implied_value_usd": 2215559,
      "value_score": 12.8,
      "signal_score": 36.3,
      "score": 20,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 146,
      "name": "SpringSui",
      "slug": "springsui",
      "category": "Liquid Staking",
      "chains": [
        "Sui"
      ],
      "tvl": 52870670,
      "tvl_usd": 52870670,
      "change_7d": -8.46,
      "age_days": 743,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.958,
      "maturity": 0.871,
      "breadth": 1,
      "implied_value": 2206207,
      "implied_value_usd": 2206207,
      "value_score": 12.7,
      "signal_score": 35,
      "score": 19,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 0.2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $0.20 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.7,
      "farm_time_minutes": 60
    },
    {
      "rank": 147,
      "name": "Exponent Strategy Vaults",
      "slug": "exponent-strategy-vaults",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana"
      ],
      "tvl": 16952539,
      "tvl_usd": 16952539,
      "change_7d": -7.52,
      "age_days": 150,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.962,
      "maturity": 0.655,
      "breadth": 1,
      "implied_value": 2185408,
      "implied_value_usd": 2185408,
      "value_score": 12.6,
      "signal_score": 13.8,
      "score": 13,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $0.05 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.25,
      "farm_time_minutes": 70
    },
    {
      "rank": 148,
      "name": "Strata Markets",
      "slug": "strata-markets",
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "tvl": 14899908,
      "tvl_usd": 14899908,
      "change_7d": -3.97,
      "age_days": 394,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 0.98,
      "maturity": 0.744,
      "breadth": 1,
      "implied_value": 2075096,
      "implied_value_usd": 2075096,
      "value_score": 11.7,
      "signal_score": 23.8,
      "score": 15,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 149,
      "name": "Predict Fun",
      "slug": "predict-fun",
      "category": "Prediction Market",
      "chains": [
        "Binance",
        "Blast"
      ],
      "tvl": 10662527,
      "tvl_usd": 10662527,
      "change_7d": 9.4,
      "age_days": 795,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.047,
      "maturity": 0.89,
      "breadth": 1.02,
      "implied_value": 2074195,
      "implied_value_usd": 2074195,
      "value_score": 11.7,
      "signal_score": 48.8,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Place a small bet with a variable amount (e.g. $27) on a live market",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.3,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Trade a second market in a different category",
          "why": "Multi-market usage; not a single-trade farmer",
          "est_cost_usd": 0.3,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Provide liquidity to a market if the protocol offers it",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different amount",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.3,
          "est_minutes": 5
        },
        {
          "step": 5,
          "action": "Resolve / claim winnings and re-stake a portion",
          "why": "Claim + re-trade is a distinct activity pattern",
          "est_cost_usd": 0.6,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join community / governance channels if open",
          "why": "Community participation supports eligibility",
          "est_cost_usd": 0,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Place a small bet with a variable amount (e.g. $27) on a live market. Why it counts: Base trading activity; volume counts. Cost: about $0.30 gas. Time: about 5 minutes.",
        "Trade a second market in a different category. Why it counts: Multi-market usage; not a single-trade farmer. Cost: about $0.30 gas. Time: about 5 minutes.",
        "Provide liquidity to a market if the protocol offers it. Why it counts: LP is a separate qualifying criterion. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different amount. Why it counts: Active months matter more than one big day. Cost: about $0.30 gas. Time: about 5 minutes.",
        "Resolve / claim winnings and re-stake a portion. Why it counts: Claim + re-trade is a distinct activity pattern. Cost: about $0.60 gas. Time: about 10 minutes.",
        "Join community / governance channels if open. Why it counts: Community participation supports eligibility. Cost: about $0.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 1.8,
      "farm_time_minutes": 50
    },
    {
      "rank": 150,
      "name": "Syntropia",
      "slug": "syntropia",
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum"
      ],
      "tvl": 13588961,
      "tvl_usd": 13588961,
      "change_7d": -0.02,
      "age_days": 395,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1,
      "maturity": 0.744,
      "breadth": 1,
      "implied_value": 2068841,
      "implied_value_usd": 2068841,
      "value_score": 11.7,
      "signal_score": 23.8,
      "score": 15,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 151,
      "name": "GrowiHF",
      "slug": "growihf",
      "category": "Yield",
      "chains": [
        "Hyperliquid L1",
        "Hibachi"
      ],
      "tvl": 12818453,
      "tvl_usd": 12818453,
      "change_7d": 0.98,
      "age_days": 614,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 1.005,
      "maturity": 0.824,
      "breadth": 1.02,
      "implied_value": 2068618,
      "implied_value_usd": 2068618,
      "value_score": 11.7,
      "signal_score": 36.3,
      "score": 19,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 152,
      "name": "YieldFi",
      "slug": "yieldfi",
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum",
        "Base",
        "Arbitrum",
        "Plume Mainnet",
        "Sonic",
        "Binance",
        "Optimism",
        "Plasma",
        "Katana",
        "TAC",
        "Saga",
        "Avalanche",
        "Linea"
      ],
      "tvl": 10760030,
      "tvl_usd": 10760030,
      "change_7d": -3.49,
      "age_days": 677,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.983,
      "maturity": 0.847,
      "breadth": 1.1,
      "implied_value": 2015771,
      "implied_value_usd": 2015771,
      "value_score": 11.3,
      "signal_score": 48.8,
      "score": 23,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 153,
      "name": "Fira",
      "slug": "fira",
      "category": "Lending",
      "chains": [
        "Ethereum"
      ],
      "tvl": 19999009,
      "tvl_usd": 19999009,
      "change_7d": 11.64,
      "age_days": 291,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 1.058,
      "maturity": 0.706,
      "breadth": 1,
      "implied_value": 1973023,
      "implied_value_usd": 1973023,
      "value_score": 10.9,
      "signal_score": 30,
      "score": 17,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 8,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $8.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $8.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 64,
      "farm_time_minutes": 80
    },
    {
      "rank": 154,
      "name": "T3tris Finance",
      "slug": "t3tris-finance",
      "category": "Onchain Capital Allocator",
      "chains": [
        "Arbitrum",
        "Robinhood Chain"
      ],
      "tvl": 13863510,
      "tvl_usd": 13863510,
      "change_7d": 6.71,
      "age_days": 142,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.034,
      "maturity": 0.652,
      "breadth": 1.02,
      "implied_value": 1949053,
      "implied_value_usd": 1949053,
      "value_score": 10.7,
      "signal_score": 32.5,
      "score": 17,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.5,
      "farm_time_minutes": 70
    },
    {
      "rank": 155,
      "name": "Syntetika",
      "slug": "syntetika",
      "category": "Risk Curators",
      "chains": [
        "Base"
      ],
      "tvl": 14612979,
      "tvl_usd": 14612979,
      "change_7d": -9.96,
      "age_days": 87,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.95,
      "maturity": 0.632,
      "breadth": 1,
      "implied_value": 1794636,
      "implied_value_usd": 1794636,
      "value_score": 9.4,
      "signal_score": 13.8,
      "score": 11,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.5,
      "farm_time_minutes": 70
    },
    {
      "rank": 156,
      "name": "Reya Perps",
      "slug": "reya-perps",
      "category": "Derivatives",
      "chains": [
        "Reya Network"
      ],
      "tvl": 9800082,
      "tvl_usd": 9800082,
      "change_7d": -1.33,
      "age_days": 823,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.993,
      "maturity": 0.901,
      "breadth": 1,
      "implied_value": 1793634,
      "implied_value_usd": 1793634,
      "value_score": 9.4,
      "signal_score": 30,
      "score": 16,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 65
    },
    {
      "rank": 157,
      "name": "Qearn",
      "slug": "qearn",
      "category": "Staking Pool",
      "chains": [
        "Qubic"
      ],
      "tvl": 10991952,
      "tvl_usd": 10991952,
      "change_7d": -8.52,
      "age_days": 604,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.957,
      "maturity": 0.821,
      "breadth": 1,
      "implied_value": 1766674,
      "implied_value_usd": 1766674,
      "value_score": 9.2,
      "signal_score": 23.8,
      "score": 14,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 158,
      "name": "Fluxion Network",
      "slug": "fluxion-network",
      "category": "Dexs",
      "chains": [
        "Mantle"
      ],
      "tvl": 7128833,
      "tvl_usd": 7128833,
      "change_7d": 2.08,
      "age_days": 315,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 1.01,
      "maturity": 0.715,
      "breadth": 1,
      "implied_value": 1761513,
      "implied_value_usd": 1761513,
      "value_score": 9.1,
      "signal_score": 23.8,
      "score": 13,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 159,
      "name": "Icarus CL",
      "slug": "icarus-cl",
      "category": "Dexs",
      "chains": [
        "RISE"
      ],
      "tvl": 8023861,
      "tvl_usd": 8023861,
      "change_7d": -0.06,
      "age_days": 85,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 1,
      "maturity": 0.631,
      "breadth": 1,
      "implied_value": 1731194,
      "implied_value_usd": 1731194,
      "value_score": 8.8,
      "signal_score": 13.8,
      "score": 10,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 160,
      "name": "BIMA CDP",
      "slug": "bima-cdp",
      "category": "CDP",
      "chains": [
        "Bitcoin",
        "Ethereum",
        "Hemi",
        "CORE",
        "Sonic",
        "Plume Mainnet",
        "Binance",
        "Goat"
      ],
      "tvl": 9657334,
      "tvl_usd": 9657334,
      "change_7d": -6.41,
      "age_days": 535,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.968,
      "maturity": 0.795,
      "breadth": 1.1,
      "implied_value": 1673209,
      "implied_value_usd": 1673209,
      "value_score": 8.3,
      "signal_score": 42.5,
      "score": 19,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 161,
      "name": "Kava Mint",
      "slug": "kava-mint",
      "category": "CDP",
      "chains": [
        "Kava"
      ],
      "tvl": 10497149,
      "tvl_usd": 10497149,
      "change_7d": -8.1,
      "age_days": null,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.959,
      "maturity": 0.8,
      "breadth": 1,
      "implied_value": 1648335,
      "implied_value_usd": 1648335,
      "value_score": 8,
      "signal_score": 23.8,
      "score": 13,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 162,
      "name": "Exponent Risk Tranching",
      "slug": "exponent-risk-tranching",
      "category": "Yield",
      "chains": [
        "Solana"
      ],
      "tvl": 13424399,
      "tvl_usd": 13424399,
      "change_7d": -1.56,
      "age_days": 122,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 0.992,
      "maturity": 0.645,
      "breadth": 1,
      "implied_value": 1639855,
      "implied_value_usd": 1639855,
      "value_score": 8,
      "signal_score": 13.8,
      "score": 10,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 163,
      "name": "Monolith Market",
      "slug": "monolith-market",
      "category": "CDP",
      "chains": [
        "Ethereum"
      ],
      "tvl": 7156099,
      "tvl_usd": 7156099,
      "change_7d": 162.86,
      "age_days": 191,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.6,
      "maturity": 0.67,
      "breadth": 1,
      "implied_value": 1568809,
      "implied_value_usd": 1568809,
      "value_score": 7.2,
      "signal_score": 36.3,
      "score": 16,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 164,
      "name": "Snuggle",
      "slug": "snuggle",
      "category": "Liquidity Manager",
      "chains": [
        "Robinhood Chain",
        "Base",
        "Arbitrum"
      ],
      "tvl": 10681820,
      "tvl_usd": 10681820,
      "change_7d": -2.76,
      "age_days": 273,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.986,
      "maturity": 0.7,
      "breadth": 1.04,
      "implied_value": 1568301,
      "implied_value_usd": 1568301,
      "value_score": 7.2,
      "signal_score": 30,
      "score": 14,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.5,
      "farm_time_minutes": 65
    },
    {
      "rank": 165,
      "name": "TAU Labs",
      "slug": "tau-labs",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Base",
        "Flow",
        "Plasma"
      ],
      "tvl": 10548591,
      "tvl_usd": 10548591,
      "change_7d": -10.02,
      "age_days": 332,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.95,
      "maturity": 0.721,
      "breadth": 1.06,
      "implied_value": 1567184,
      "implied_value_usd": 1567184,
      "value_score": 7.2,
      "signal_score": 30,
      "score": 14,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 166,
      "name": "STRATO CDP",
      "slug": "strato-cdp",
      "category": "CDP",
      "chains": [
        "Strato"
      ],
      "tvl": 12637917,
      "tvl_usd": 12637917,
      "change_7d": -18.45,
      "age_days": 183,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.908,
      "maturity": 0.667,
      "breadth": 1,
      "implied_value": 1565026,
      "implied_value_usd": 1565026,
      "value_score": 7.2,
      "signal_score": 11.3,
      "score": 8,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 167,
      "name": "Set Protocol",
      "slug": "set-protocol",
      "category": "Indexes",
      "chains": [
        "Ethereum"
      ],
      "tvl": 10110428,
      "tvl_usd": 10110428,
      "change_7d": -12.7,
      "age_days": null,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.937,
      "maturity": 0.8,
      "breadth": 1,
      "implied_value": 1549599,
      "implied_value_usd": 1549599,
      "value_score": 7,
      "signal_score": 23.8,
      "score": 12,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 168,
      "name": "Defa By InvoiceMate",
      "slug": "defa-by-invoicemate",
      "category": "RWA",
      "chains": [
        "Stellar",
        "ZIGChain",
        "Starknet"
      ],
      "tvl": 7188149,
      "tvl_usd": 7188149,
      "change_7d": 0,
      "age_days": 262,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 1,
      "maturity": 0.696,
      "breadth": 1.04,
      "implied_value": 1430226,
      "implied_value_usd": 1430226,
      "value_score": 5.8,
      "signal_score": 30,
      "score": 13,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2,
      "farm_time_minutes": 75
    },
    {
      "rank": 169,
      "name": "MEV Capital",
      "slug": "mev-capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Hyperliquid L1",
        "Base",
        "Sui",
        "Avalanche",
        "Arbitrum",
        "Unichain",
        "Sonic",
        "Polygon",
        "Plume",
        "Berachain",
        "Binance"
      ],
      "tvl": 8320641,
      "tvl_usd": 8320641,
      "change_7d": -11.61,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.942,
      "maturity": 0.798,
      "breadth": 1.1,
      "implied_value": 1408071,
      "implied_value_usd": 1408071,
      "value_score": 5.5,
      "signal_score": 48.8,
      "score": 18,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 170,
      "name": "SuperEarn",
      "slug": "superearn",
      "category": "Yield",
      "chains": [
        "Klaytn"
      ],
      "tvl": 9764948,
      "tvl_usd": 9764948,
      "change_7d": 5.33,
      "age_days": 319,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 1.027,
      "maturity": 0.717,
      "breadth": 1,
      "implied_value": 1372036,
      "implied_value_usd": 1372036,
      "value_score": 5.1,
      "signal_score": 30,
      "score": 13,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 171,
      "name": "SharpByte Capital",
      "slug": "sharpbyte-capital",
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Fluent"
      ],
      "tvl": 10649873,
      "tvl_usd": 10649873,
      "change_7d": -8.08,
      "age_days": 72,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.96,
      "maturity": 0.626,
      "breadth": 1.04,
      "implied_value": 1361744,
      "implied_value_usd": 1361744,
      "value_score": 5,
      "signal_score": 26.3,
      "score": 11,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 172,
      "name": "Temple",
      "slug": "temple",
      "category": "Dexs",
      "chains": [
        "Canton"
      ],
      "tvl": 6296885,
      "tvl_usd": 6296885,
      "change_7d": -5.32,
      "age_days": 95,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.973,
      "maturity": 0.635,
      "breadth": 1,
      "implied_value": 1330524,
      "implied_value_usd": 1330524,
      "value_score": 4.6,
      "signal_score": 13.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 173,
      "name": "NodeDAO",
      "slug": "nodedao",
      "category": "Liquid Staking",
      "chains": [
        "Ethereum"
      ],
      "tvl": 27596683,
      "tvl_usd": 27596683,
      "change_7d": -14.37,
      "age_days": 1276,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.928,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 1280684,
      "implied_value_usd": 1280684,
      "value_score": 4,
      "signal_score": 36.3,
      "score": 14,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 174,
      "name": "Block Analitica",
      "slug": "block-analitica",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Ethereum",
        "Arbitrum",
        "Sonic"
      ],
      "tvl": 7739360,
      "tvl_usd": 7739360,
      "change_7d": -10.15,
      "age_days": 543,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.949,
      "maturity": 0.798,
      "breadth": 1.06,
      "implied_value": 1271821,
      "implied_value_usd": 1271821,
      "value_score": 3.9,
      "signal_score": 36.3,
      "score": 14,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 175,
      "name": "Vault Street",
      "slug": "vault-street",
      "category": "RWA",
      "chains": [
        "Ethereum"
      ],
      "tvl": 7001824,
      "tvl_usd": 7001824,
      "change_7d": -0.53,
      "age_days": 127,
      "comparable": 0.275,
      "comparable_peers": 9,
      "growth": 0.997,
      "maturity": 0.646,
      "breadth": 1,
      "implied_value": 1241318,
      "implied_value_usd": 1241318,
      "value_score": 3.5,
      "signal_score": 13.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Buy / mint a variable amount (e.g. $173) of the tokenised asset",
          "why": "Base interaction; volume counts toward tiers",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Hold the position and collect yield / rewards for 4+ weeks",
          "why": "Holding duration is a longevity signal",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 3,
          "action": "Use the asset as collateral or in a second product if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 4,
          "action": "Add a second, different amount in a new month",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Complete any official KYC / verification the protocol requires",
          "why": "RWA protocols often gate eligibility on verification",
          "est_cost_usd": 0,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Buy / mint a variable amount (e.g. $173) of the tokenised asset. Why it counts: Base interaction; volume counts toward tiers. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position and collect yield / rewards for 4+ weeks. Why it counts: Holding duration is a longevity signal. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Use the asset as collateral or in a second product if offered. Why it counts: Multi-feature usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Add a second, different amount in a new month. Why it counts: Active months; avoids one-day batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Complete any official KYC / verification the protocol requires. Why it counts: RWA protocols often gate eligibility on verification. Cost: about $0.00 gas. Time: about 20 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 32,
      "farm_time_minutes": 75
    },
    {
      "rank": 176,
      "name": "Antarctic",
      "slug": "antarctic",
      "category": "Derivatives",
      "chains": [
        "Arbitrum"
      ],
      "tvl": 8365056,
      "tvl_usd": 8365056,
      "change_7d": -4.6,
      "age_days": 359,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.977,
      "maturity": 0.731,
      "breadth": 1,
      "implied_value": 1222426,
      "implied_value_usd": 1222426,
      "value_score": 3.2,
      "signal_score": 17.5,
      "score": 8,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 3.5,
      "farm_time_minutes": 65
    },
    {
      "rank": 177,
      "name": "BTCFi CDP",
      "slug": "btcfi-cdp",
      "category": "CDP",
      "chains": [
        "Bifrost Network",
        "Bitcoin",
        "Base",
        "CORE"
      ],
      "tvl": 6039993,
      "tvl_usd": 6039993,
      "change_7d": -10.49,
      "age_days": 936,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.948,
      "maturity": 0.942,
      "breadth": 1.06,
      "implied_value": 1168948,
      "implied_value_usd": 1168948,
      "value_score": 2.5,
      "signal_score": 42.5,
      "score": 15,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 0.5,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $0.50 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 3.5,
      "farm_time_minutes": 60
    },
    {
      "rank": 178,
      "name": "GoonFi",
      "slug": "goonfi",
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "tvl": 5227088,
      "tvl_usd": 5227088,
      "change_7d": -2.2,
      "age_days": 75,
      "comparable": 0.342,
      "comparable_peers": 11,
      "growth": 0.989,
      "maturity": 0.627,
      "breadth": 1,
      "implied_value": 1109228,
      "implied_value_usd": 1109228,
      "value_score": 1.7,
      "signal_score": 13.8,
      "score": 5,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Swap a variable amount (e.g. $83) between two assets",
          "why": "Base swap activity; volume counts toward tiers",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Add liquidity to a pool in a later week and hold the position",
          "why": "LP shows commitment; a separate qualifying criterion",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Swap on a second chain the DEX supports, via its official route",
          "why": "Multi-chain usage; breadth is rewarded",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a limit order or a second product (perps / aggregator) if offered",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Repeat a swap with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote or join governance / feedback channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Swap a variable amount (e.g. $83) between two assets. Why it counts: Base swap activity; volume counts toward tiers. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Add liquidity to a pool in a later week and hold the position. Why it counts: LP shows commitment; a separate qualifying criterion. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Swap on a second chain the DEX supports, via its official route. Why it counts: Multi-chain usage; breadth is rewarded. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a limit order or a second product (perps / aggregator) if offered. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Repeat a swap with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Vote or join governance / feedback channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 179,
      "name": "Stakee",
      "slug": "stakee",
      "category": "Liquid Staking",
      "chains": [
        "TON"
      ],
      "tvl": 22926580,
      "tvl_usd": 22926580,
      "change_7d": -5.08,
      "age_days": 1054,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.975,
      "maturity": 0.985,
      "breadth": 1,
      "implied_value": 1100493,
      "implied_value_usd": 1100493,
      "value_score": 1.5,
      "signal_score": 30,
      "score": 10,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 0.2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $0.20 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.7,
      "farm_time_minutes": 60
    },
    {
      "rank": 180,
      "name": "Crypto.com Liquid Staking",
      "slug": "crypto.com-liquid-staking",
      "category": "Liquid Staking",
      "chains": [
        "Cronos",
        "Solana"
      ],
      "tvl": 23614593,
      "tvl_usd": 23614593,
      "change_7d": -12.58,
      "age_days": 996,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.937,
      "maturity": 0.964,
      "breadth": 1.02,
      "implied_value": 1087801,
      "implied_value_usd": 1087801,
      "value_score": 1.4,
      "signal_score": 36.3,
      "score": 12,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 181,
      "name": "Pangolins",
      "slug": "pangolins",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Binance"
      ],
      "tvl": 8184353,
      "tvl_usd": 8184353,
      "change_7d": -3.08,
      "age_days": 71,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.985,
      "maturity": 0.626,
      "breadth": 1.02,
      "implied_value": 1052511,
      "implied_value_usd": 1052511,
      "value_score": 0.8,
      "signal_score": 20,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.5,
      "farm_time_minutes": 70
    },
    {
      "rank": 182,
      "name": "Boros",
      "slug": "boros",
      "category": "Interest Rate Derivatives",
      "chains": [
        "Arbitrum"
      ],
      "tvl": 6838100,
      "tvl_usd": 6838100,
      "change_7d": -10.38,
      "age_days": 464,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.948,
      "maturity": 0.769,
      "breadth": 1,
      "implied_value": 1020577,
      "implied_value_usd": 1020577,
      "value_score": 0.3,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.5,
      "farm_time_minutes": 65
    },
    {
      "rank": 183,
      "name": "TurboFlow Perps",
      "slug": "turboflow-perps",
      "category": "Derivatives",
      "chains": [
        "Binance",
        "Solana"
      ],
      "tvl": 6664850,
      "tvl_usd": 6664850,
      "change_7d": -1,
      "age_days": 374,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.995,
      "maturity": 0.737,
      "breadth": 1.02,
      "implied_value": 1019307,
      "implied_value_usd": 1019307,
      "value_score": 0.3,
      "signal_score": 30,
      "score": 9,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 0.6,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.3,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $0.60 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $0.30 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.1,
      "farm_time_minutes": 65
    },
    {
      "rank": 184,
      "name": "Vesu",
      "slug": "vesu",
      "category": "Lending",
      "chains": [
        "Starknet"
      ],
      "tvl": 8910633,
      "tvl_usd": 8910633,
      "change_7d": -10.47,
      "age_days": 855,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.948,
      "maturity": 0.912,
      "breadth": 1,
      "implied_value": 1016920,
      "implied_value_usd": 1016920,
      "value_score": 0.3,
      "signal_score": 30,
      "score": 9,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 0.5,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $0.50 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $0.50 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 4,
      "farm_time_minutes": 80
    },
    {
      "rank": 185,
      "name": "StableHodl",
      "slug": "stablehodl",
      "category": "Yield",
      "chains": [
        "Polygon",
        "Ethereum",
        "Binance",
        "HeLa"
      ],
      "tvl": 6358544,
      "tvl_usd": 6358544,
      "change_7d": 0.01,
      "age_days": 509,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 1,
      "maturity": 0.786,
      "breadth": 1.06,
      "implied_value": 1011804,
      "implied_value_usd": 1011804,
      "value_score": 0.2,
      "signal_score": 42.5,
      "score": 13,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 186,
      "name": "BULK",
      "slug": "bulk",
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "tvl": 7473241,
      "tvl_usd": 7473241,
      "change_7d": 0.46,
      "age_days": 159,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1.002,
      "maturity": 0.658,
      "breadth": 1,
      "implied_value": 1008421,
      "implied_value_usd": 1008421,
      "value_score": 0.1,
      "signal_score": 20,
      "score": 6,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 65
    },
    {
      "rank": 187,
      "name": "SUBFROST",
      "slug": "subfrost",
      "category": "Decentralized BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "tvl": 7781298,
      "tvl_usd": 7781298,
      "change_7d": -9.39,
      "age_days": 108,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.953,
      "maturity": 0.639,
      "breadth": 1.02,
      "implied_value": 989505,
      "implied_value_usd": 989505,
      "value_score": 0,
      "signal_score": 20,
      "score": 6,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Use the protocol's core feature once with a variable amount (e.g. $118)",
          "why": "Base interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Use a second feature of the same protocol in the same week",
          "why": "Multi-feature usage beats single-function farming",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Repeat the core action with a different amount in a new month",
          "why": "Active months matter more than one big day",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold any position or receipt token for 4+ weeks",
          "why": "Longevity is a stronger signal than volume alone",
          "est_cost_usd": 0,
          "est_minutes": 5
        },
        {
          "step": 6,
          "action": "Vote on governance proposals or join community channels if open",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Use the protocol's core feature once with a variable amount (e.g. $118). Why it counts: Base interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use a second feature of the same protocol in the same week. Why it counts: Multi-feature usage beats single-function farming. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Repeat the core action with a different amount in a new month. Why it counts: Active months matter more than one big day. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold any position or receipt token for 4+ weeks. Why it counts: Longevity is a stronger signal than volume alone. Cost: about $0.00 gas. Time: about 5 minutes.",
        "Vote on governance proposals or join community channels if open. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 65
    },
    {
      "rank": 188,
      "name": "InceptionLRT (Isolated Restaking)",
      "slug": "inceptionlrt-(isolated-restaking)",
      "category": "Liquid Restaking",
      "chains": [
        "Ethereum"
      ],
      "tvl": 5352149,
      "tvl_usd": 5352149,
      "change_7d": -14.33,
      "age_days": 1019,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.928,
      "maturity": 0.972,
      "breadth": 1,
      "implied_value": 988220,
      "implied_value_usd": 988220,
      "value_score": 0,
      "signal_score": 30,
      "score": 9,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 16,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $16.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 189,
      "name": "Anthias Labs",
      "slug": "anthias-labs",
      "category": "Risk Curators",
      "chains": [
        "Base"
      ],
      "tvl": 7340723,
      "tvl_usd": 7340723,
      "change_7d": -9.86,
      "age_days": 193,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.951,
      "maturity": 0.671,
      "breadth": 1,
      "implied_value": 957254,
      "implied_value_usd": 957254,
      "value_score": 0,
      "signal_score": 17.5,
      "score": 5,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $0.50 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.5,
      "farm_time_minutes": 70
    },
    {
      "rank": 190,
      "name": "alphagrowth",
      "slug": "alphagrowth",
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Unichain",
        "Ethereum",
        "Linea",
        "Monad"
      ],
      "tvl": 5798353,
      "tvl_usd": 5798353,
      "change_7d": -9.07,
      "age_days": 407,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.955,
      "maturity": 0.749,
      "breadth": 1.08,
      "implied_value": 915607,
      "implied_value_usd": 915607,
      "value_score": 0,
      "signal_score": 42.5,
      "score": 13,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 191,
      "name": "HertzFlow",
      "slug": "hertzflow",
      "category": "Derivatives",
      "chains": [
        "Binance"
      ],
      "tvl": 6937718,
      "tvl_usd": 6937718,
      "change_7d": 0.01,
      "age_days": 75,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1,
      "maturity": 0.627,
      "breadth": 1,
      "implied_value": 890482,
      "implied_value_usd": 890482,
      "value_score": 0,
      "signal_score": 20,
      "score": 6,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Open a small perpetual position with a variable size (e.g. $64)",
          "why": "Base trading activity; volume counts",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Close part of the position, then open a second market",
          "why": "Multi-market usage; real trading pattern",
          "est_cost_usd": 0.6,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Provide liquidity / stake in the insurance fund if offered",
          "why": "LP is a separate qualifying criterion",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Trade again in a new month with a different size",
          "why": "Active months; avoids one-day batching",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use a limit / stop order feature if offered",
          "why": "Multi-feature usage",
          "est_cost_usd": 0.3,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.3,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Open a small perpetual position with a variable size (e.g. $64). Why it counts: Base trading activity; volume counts. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Close part of the position, then open a second market. Why it counts: Multi-market usage; real trading pattern. Cost: about $0.60 gas. Time: about 10 minutes.",
        "Provide liquidity / stake in the insurance fund if offered. Why it counts: LP is a separate qualifying criterion. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Trade again in a new month with a different size. Why it counts: Active months; avoids one-day batching. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Use a limit / stop order feature if offered. Why it counts: Multi-feature usage. Cost: about $0.30 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong multiplier. Cost: about $0.30 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 2.1,
      "farm_time_minutes": 65
    },
    {
      "rank": 192,
      "name": "BEND",
      "slug": "bend",
      "category": "Lending",
      "chains": [
        "Berachain"
      ],
      "tvl": 9018862,
      "tvl_usd": 9018862,
      "change_7d": -4.96,
      "age_days": 388,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.975,
      "maturity": 0.742,
      "breadth": 1,
      "implied_value": 861151,
      "implied_value_usd": 861151,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 0.4,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 0.4,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 0.2,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 0.2,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 0.2,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 0.2,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $0.40 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $0.40 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $0.20 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $0.20 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $0.20 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $0.20 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 1.6,
      "farm_time_minutes": 80
    },
    {
      "rank": 193,
      "name": "Aftermath afLP",
      "slug": "aftermath-aflp",
      "category": "Yield",
      "chains": [
        "Sui"
      ],
      "tvl": 6451190,
      "tvl_usd": 6451190,
      "change_7d": -1.73,
      "age_days": 233,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 0.991,
      "maturity": 0.685,
      "breadth": 1,
      "implied_value": 836882,
      "implied_value_usd": 836882,
      "value_score": 0,
      "signal_score": 17.5,
      "score": 5,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 0.2,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $0.20 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.7,
      "farm_time_minutes": 60
    },
    {
      "rank": 194,
      "name": "Nucleus",
      "slug": "nucleus",
      "category": "Yield Aggregator",
      "chains": [
        "Plume Mainnet",
        "Ethereum",
        "Arbitrum",
        "Swellchain"
      ],
      "tvl": 5007171,
      "tvl_usd": 5007171,
      "change_7d": -24.24,
      "age_days": 703,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.879,
      "maturity": 0.857,
      "breadth": 1.06,
      "implied_value": 817572,
      "implied_value_usd": 817572,
      "value_score": 0,
      "signal_score": 30,
      "score": 9,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 195,
      "name": "Vena Finance",
      "slug": "vena-finance",
      "category": "Lending",
      "chains": [
        "Fluent"
      ],
      "tvl": 9223143,
      "tvl_usd": 9223143,
      "change_7d": 0.32,
      "age_days": 178,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 1.002,
      "maturity": 0.665,
      "breadth": 1,
      "implied_value": 810938,
      "implied_value_usd": 810938,
      "value_score": 0,
      "signal_score": 20,
      "score": 6,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 1,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $1.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $1.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 8,
      "farm_time_minutes": 80
    },
    {
      "rank": 196,
      "name": "Loopscale Curation",
      "slug": "loopscale-curation",
      "category": "Risk Curators",
      "chains": [
        "Solana"
      ],
      "tvl": 6374060,
      "tvl_usd": 6374060,
      "change_7d": -3.58,
      "age_days": 45,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.982,
      "maturity": 0.616,
      "breadth": 1,
      "implied_value": 789439,
      "implied_value_usd": 789439,
      "value_score": 0,
      "signal_score": 13.8,
      "score": 4,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $0.05 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.25,
      "farm_time_minutes": 70
    },
    {
      "rank": 197,
      "name": "Mezzanine",
      "slug": "mezzanine",
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Solana"
      ],
      "tvl": 5851280,
      "tvl_usd": 5851280,
      "change_7d": 18.6,
      "age_days": 18,
      "comparable": 0.191,
      "comparable_peers": 9,
      "growth": 1.093,
      "maturity": 0.607,
      "breadth": 1.02,
      "implied_value": 755761,
      "implied_value_usd": 755761,
      "value_score": 0,
      "signal_score": 32.5,
      "score": 10,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 198,
      "name": "Swan DAO",
      "slug": "swan-dao",
      "category": "CDP",
      "chains": [
        "Ethereum"
      ],
      "tvl": 6142072,
      "tvl_usd": 6142072,
      "change_7d": null,
      "age_days": 2,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 1,
      "maturity": 0.601,
      "breadth": 1,
      "implied_value": 754817,
      "implied_value_usd": 754817,
      "value_score": 0,
      "signal_score": 20,
      "score": 6,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit into a vault with a variable amount (e.g. $214)",
          "why": "Base vault interaction; starts the active-months clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault / strategy in a later week",
          "why": "Multi-strategy usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Claim or compound rewards (if any) instead of leaving them idle",
          "why": "Reward interaction is a distinct on-chain event",
          "est_cost_usd": 8,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Withdraw part, re-deposit a different amount next month",
          "why": "Activity spread across months; avoids batching",
          "est_cost_usd": 16,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Try the protocol on a second chain if supported",
          "why": "Multi-chain breadth",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Join governance / community votes if open",
          "why": "Governance is a strong eligibility signal",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit into a vault with a variable amount (e.g. $214). Why it counts: Base vault interaction; starts the active-months clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault / strategy in a later week. Why it counts: Multi-strategy usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Claim or compound rewards (if any) instead of leaving them idle. Why it counts: Reward interaction is a distinct on-chain event. Cost: about $8.00 gas. Time: about 5 minutes.",
        "Withdraw part, re-deposit a different amount next month. Why it counts: Activity spread across months; avoids batching. Cost: about $16.00 gas. Time: about 10 minutes.",
        "Try the protocol on a second chain if supported. Why it counts: Multi-chain breadth. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Join governance / community votes if open. Why it counts: Governance is a strong eligibility signal. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 56,
      "farm_time_minutes": 60
    },
    {
      "rank": 199,
      "name": "DAMM Capital",
      "slug": "damm-capital",
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Arbitrum"
      ],
      "tvl": 5816640,
      "tvl_usd": 5816640,
      "change_7d": -10.56,
      "age_days": 65,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.947,
      "maturity": 0.624,
      "breadth": 1.02,
      "implied_value": 717087,
      "implied_value_usd": 717087,
      "value_score": 0,
      "signal_score": 20,
      "score": 6,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 8,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 8,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 8,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $8.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $8.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $8.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 40,
      "farm_time_minutes": 70
    },
    {
      "rank": 200,
      "name": "Granite",
      "slug": "granite",
      "category": "Lending",
      "chains": [
        "Stacks"
      ],
      "tvl": 6183687,
      "tvl_usd": 6183687,
      "change_7d": -4.28,
      "age_days": 528,
      "comparable": 0.132,
      "comparable_peers": 15,
      "growth": 0.979,
      "maturity": 0.793,
      "breadth": 1,
      "implied_value": 633319,
      "implied_value_usd": 633319,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it",
          "why": "Supply + borrow = two contract interactions; volume + active position",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 2,
          "action": "Repay part of the loan, then borrow a different asset",
          "why": "Multi-asset usage; shows the protocol is used, not just parked",
          "est_cost_usd": 2,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Top up the deposit in a later week with a different amount",
          "why": "Activity in a second distinct month; avoids one-day batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Use a second feature (e.g. vault, isolated pool or rate switch) if offered",
          "why": "Multi-contract interaction is a tiered-scoring multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 5,
          "action": "Vote on a governance proposal or join the community forum if open",
          "why": "Governance participation is one of the strongest eligibility signals",
          "est_cost_usd": 1,
          "est_minutes": 20
        },
        {
          "step": 6,
          "action": "Keep the position open 4+ weeks; close or adjust only after a new month starts",
          "why": "Active-months and longevity count more than a single big day",
          "est_cost_usd": 1,
          "est_minutes": 10
        }
      ],
      "farm_steps": [
        "Deposit collateral (variable amount, e.g. $137) and borrow a small amount against it. Why it counts: Supply + borrow = two contract interactions; volume + active position. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Repay part of the loan, then borrow a different asset. Why it counts: Multi-asset usage; shows the protocol is used, not just parked. Cost: about $2.00 gas. Time: about 10 minutes.",
        "Top up the deposit in a later week with a different amount. Why it counts: Activity in a second distinct month; avoids one-day batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use a second feature (e.g. vault, isolated pool or rate switch) if offered. Why it counts: Multi-contract interaction is a tiered-scoring multiplier. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote on a governance proposal or join the community forum if open. Why it counts: Governance participation is one of the strongest eligibility signals. Cost: about $1.00 gas. Time: about 20 minutes.",
        "Keep the position open 4+ weeks; close or adjust only after a new month starts. Why it counts: Active-months and longevity count more than a single big day. Cost: about $1.00 gas. Time: about 10 minutes."
      ],
      "farm_cost_usd": 8,
      "farm_time_minutes": 80
    },
    {
      "rank": 201,
      "name": "Monarq",
      "slug": "monarq",
      "category": "Risk Curators",
      "chains": [
        "Flare"
      ],
      "tvl": 5132234,
      "tvl_usd": 5132234,
      "change_7d": -18.52,
      "age_days": 67,
      "comparable": 0.205,
      "comparable_peers": 126,
      "growth": 0.907,
      "maturity": 0.624,
      "breadth": 1,
      "implied_value": 594923,
      "implied_value_usd": 594923,
      "value_score": 0,
      "signal_score": 7.5,
      "score": 2,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Deposit a variable amount (e.g. $189) into a curated vault",
          "why": "Base vault interaction; starts the clock",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 2,
          "action": "Deposit into a second vault with a different risk profile",
          "why": "Multi-vault usage; separate contract interactions",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 3,
          "action": "Hold 4+ weeks and review the curator's rebalances",
          "why": "Longevity beats one-day farming",
          "est_cost_usd": 0,
          "est_minutes": 10
        },
        {
          "step": 4,
          "action": "Add funds with a different amount in a new month",
          "why": "Active months; avoids batching",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Use the vault receipt token in DeFi if supported",
          "why": "Multi-contract usage",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 6,
          "action": "Vote / join governance if the curator opens it",
          "why": "Governance is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Deposit a variable amount (e.g. $189) into a curated vault. Why it counts: Base vault interaction; starts the clock. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Deposit into a second vault with a different risk profile. Why it counts: Multi-vault usage; separate contract interactions. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold 4+ weeks and review the curator's rebalances. Why it counts: Longevity beats one-day farming. Cost: about $0.00 gas. Time: about 10 minutes.",
        "Add funds with a different amount in a new month. Why it counts: Active months; avoids batching. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Use the vault receipt token in DeFi if supported. Why it counts: Multi-contract usage. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Vote / join governance if the curator opens it. Why it counts: Governance is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 5,
      "farm_time_minutes": 70
    },
    {
      "rank": 202,
      "name": "Hylo LSTs",
      "slug": "hylo-lsts",
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "tvl": 15528891,
      "tvl_usd": 15528891,
      "change_7d": -15.11,
      "age_days": 438,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.924,
      "maturity": 0.76,
      "breadth": 1,
      "implied_value": 545509,
      "implied_value_usd": 545509,
      "value_score": 0,
      "signal_score": 17.5,
      "score": 5,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.05,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.05,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.05,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $0.10 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.05 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.05 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.05 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.35,
      "farm_time_minutes": 60
    },
    {
      "rank": 203,
      "name": "Sceptre Liquid",
      "slug": "sceptre-liquid",
      "category": "Liquid Staking",
      "chains": [
        "Flare"
      ],
      "tvl": 10334007,
      "tvl_usd": 10334007,
      "change_7d": -15.04,
      "age_days": 892,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.925,
      "maturity": 0.926,
      "breadth": 1,
      "implied_value": 442415,
      "implied_value_usd": 442415,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 204,
      "name": "ExinPool",
      "slug": "exinpool",
      "category": "Liquid Staking",
      "chains": [
        "Mixin"
      ],
      "tvl": 7489041,
      "tvl_usd": 7489041,
      "change_7d": -11.51,
      "age_days": 1545,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.942,
      "maturity": 1,
      "breadth": 1,
      "implied_value": 352903,
      "implied_value_usd": 352903,
      "value_score": 0,
      "signal_score": 36.3,
      "score": 11,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 205,
      "name": "Endur",
      "slug": "endur",
      "category": "Liquid Staking",
      "chains": [
        "Starknet"
      ],
      "tvl": 8170889,
      "tvl_usd": 8170889,
      "change_7d": -11.94,
      "age_days": 717,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.94,
      "maturity": 0.862,
      "breadth": 1,
      "implied_value": 331114,
      "implied_value_usd": 331114,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.5,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 1,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.5,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.5,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.5,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.50 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $1.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.50 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.50 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.50 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 3.5,
      "farm_time_minutes": 60
    },
    {
      "rank": 206,
      "name": "Prime Staking",
      "slug": "prime-staking",
      "category": "Liquid Staking",
      "chains": [
        "XDC"
      ],
      "tvl": 6911175,
      "tvl_usd": 6911175,
      "change_7d": -8.01,
      "age_days": 677,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.96,
      "maturity": 0.847,
      "breadth": 1,
      "implied_value": 281072,
      "implied_value_usd": 281072,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 207,
      "name": "KTON",
      "slug": "kton",
      "category": "Liquid Staking",
      "chains": [
        "TON"
      ],
      "tvl": 6728325,
      "tvl_usd": 6728325,
      "change_7d": -0.44,
      "age_days": 557,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.998,
      "maturity": 0.803,
      "breadth": 1,
      "implied_value": 269699,
      "implied_value_usd": 269699,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 0.2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 0.1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 0.1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 0.1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $0.20 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $0.10 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $0.10 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $0.10 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 0.7,
      "farm_time_minutes": 60
    },
    {
      "rank": 208,
      "name": "Biquid",
      "slug": "biquid",
      "category": "Liquid Staking",
      "chains": [
        "Bifrost Network"
      ],
      "tvl": 5743699,
      "tvl_usd": 5743699,
      "change_7d": -4.63,
      "age_days": 709,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.977,
      "maturity": 0.859,
      "breadth": 1,
      "implied_value": 240974,
      "implied_value_usd": 240974,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 209,
      "name": "ShMonad",
      "slug": "shmonad",
      "category": "Liquid Staking",
      "chains": [
        "Monad"
      ],
      "tvl": 5875911,
      "tvl_usd": 5875911,
      "change_7d": 2.89,
      "age_days": 354,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 1.014,
      "maturity": 0.729,
      "breadth": 1,
      "implied_value": 217361,
      "implied_value_usd": 217361,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    },
    {
      "rank": 210,
      "name": "Valdora Finance",
      "slug": "valdora-finance",
      "category": "Liquid Staking",
      "chains": [
        "ZIGChain"
      ],
      "tvl": 6208480,
      "tvl_usd": 6208480,
      "change_7d": -11.88,
      "age_days": 366,
      "comparable": 0.05,
      "comparable_peers": 9,
      "growth": 0.941,
      "maturity": 0.734,
      "breadth": 1,
      "implied_value": 214229,
      "implied_value_usd": 214229,
      "value_score": 0,
      "signal_score": 23.8,
      "score": 7,
      "tier": "C",
      "verdict": "Watch only",
      "watchlist": false,
      "token_status": "records no token in the sealed snapshot",
      "farm": [
        {
          "step": 1,
          "action": "Stake a variable amount (e.g. $96) and hold the liquid staking token",
          "why": "Base staking interaction; starts eligibility clock",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 2,
          "action": "Use the liquid staking token in DeFi (LP or lending) on the same chain",
          "why": "Multi-contract usage; shows genuine use of the receipt token",
          "est_cost_usd": 2,
          "est_minutes": 15
        },
        {
          "step": 3,
          "action": "Stake again with a different amount in a new month",
          "why": "Active months; not a one-day batch",
          "est_cost_usd": 1,
          "est_minutes": 5
        },
        {
          "step": 4,
          "action": "Try a second chain or a restaking option if offered",
          "why": "Breadth across chains/products",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 5,
          "action": "Hold the position 4+ weeks; unstake only part of it",
          "why": "Longevity and real usage beat quick in-and-out",
          "est_cost_usd": 1,
          "est_minutes": 10
        },
        {
          "step": 6,
          "action": "Vote on governance proposals if the protocol opens them",
          "why": "Governance participation is a strong multiplier",
          "est_cost_usd": 1,
          "est_minutes": 15
        }
      ],
      "farm_steps": [
        "Stake a variable amount (e.g. $96) and hold the liquid staking token. Why it counts: Base staking interaction; starts eligibility clock. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Use the liquid staking token in DeFi (LP or lending) on the same chain. Why it counts: Multi-contract usage; shows genuine use of the receipt token. Cost: about $2.00 gas. Time: about 15 minutes.",
        "Stake again with a different amount in a new month. Why it counts: Active months; not a one-day batch. Cost: about $1.00 gas. Time: about 5 minutes.",
        "Try a second chain or a restaking option if offered. Why it counts: Breadth across chains/products. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Hold the position 4+ weeks; unstake only part of it. Why it counts: Longevity and real usage beat quick in-and-out. Cost: about $1.00 gas. Time: about 10 minutes.",
        "Vote on governance proposals if the protocol opens them. Why it counts: Governance participation is a strong multiplier. Cost: about $1.00 gas. Time: about 15 minutes."
      ],
      "farm_cost_usd": 7,
      "farm_time_minutes": 60
    }
  ]
}
;
