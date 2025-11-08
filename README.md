# Agentic Affiliate Automation

A Next.js 14 control center that orchestrates a fully automated affiliate marketing agent for Amazon, Flipkart, and Meesho. The stack discovers viral products, harvests Pinterest creatives, generates channel-native copy with OpenAI, publishes to Facebook/Instagram/Pinterest/YouTube, and optionally boots Meta boosts – all from a single dashboard optimised for quick launches.

## Features

- **Cross-market scouting** – RapidAPI, Flipkart, and Meesho integrations (with graceful fallbacks) score trending products against configurable rating/review thresholds.
- **Creative ingestion** – Pinterest search API (or bundled sample data) yields the best-performing creatives for the selected product.
- **AI copywriting** – OpenAI "Responses" API crafts Hinglish captions tailored per platform, with heuristic fallback when a key is absent.
- **Omnichannel publishing** – Graph API, Pinterest, and YouTube Data API clients publish posts while injecting affiliate links and scheduling boosts.
- **Boost automation** – Optional Meta campaign/adset/ad creation with daily budget splitting across channels.
- **Run telemetry** – Real-time logs, run history, diagnostic badges, and credential management directly in the dashboard.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env.local` file and populate any credentials you plan to use:

```bash
# Marketplace discovery
RAPIDAPI_KEY=your_rapidapi_key
FLIPKART_TOKEN=affiliateId:affiliateToken
MEESHO_TOKEN=your_meesho_bearer_token

# Creative + publishing
PINTEREST_TOKEN=your_pinterest_access_token
META_ACCESS_TOKEN=your_long_lived_meta_token
META_AD_ACCOUNT_ID=1234567890
YOUTUBE_API_KEY=optional_if_uploading_videos
YOUTUBE_OAUTH_TOKEN=your_oauth_token

# AI copywriting
OPENAI_API_KEY=sk-...
```

All integrations gracefully degrade to curated sample data if the relevant key is missing, so you can evaluate the UI without external services.

### 3. Run locally

```bash
npm run dev
```

Open `http://localhost:3000` and enter the dashboard via **Enter Control Center**.

### 4. Production build

```bash
npm run build
npm start
```

### 5. Linting

```bash
npm run lint
```

## Dashboard Anatomy

- **Launch automation** – choose marketplaces, campaign goal, and fire a run. The agent researches, selects, and distributes in one click.
- **Affiliate profile** – store partner tags / UTM sources so every post automatically embeds your affiliate tracking.
- **Run intelligence** – inspect the latest workflow outcome, creatives, schedules, and per-platform publish results.
- **Agent telemetry** – live stream of discovery, selection, creative, distribution, and boost phases.
- **Credential vault** – stash tokens for marketplaces and social platforms (in-memory for demo; wire up secret storage for production).

## API Surface

- `POST /api/workflows` – trigger full automation (`profileId`, `marketplaces`, `minRating`, `minReviews`, `budgetInr`, `campaignGoal`).
- `GET /api/workflows` – retrieve the latest 25 runs.
- `GET /api/logs` – stream task logs (100 recent entries).
- `POST /api/credentials` – persist platform tokens.
- `POST /api/profiles` – configure affiliate preferences and tracking IDs.

The demo state is stored in-memory (`src/lib/store.ts`). Replace with a database for multi-user deployments.

## Deployment

The project is optimised for Vercel:

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-e0da9e22
```

After deployment, verify:

```bash
curl https://agentic-e0da9e22.vercel.app
```

## Notes

- All third-party API calls include error handling and fallbacks, so missing/invalid credentials won't crash runs.
- Boost automation requires both `META_ACCESS_TOKEN` and `META_AD_ACCOUNT_ID`; omit them to skip boosting.
- YouTube uploads expect an OAuth token with `youtube.upload` scope.
- Replace the in-memory store with durable storage (Supabase, Planetscale, etc.) before going live.

Enjoy running your affiliate empire on autopilot!
