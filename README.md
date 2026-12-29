<div align="center">

# MobDoc

**READMEs that keep up with your code.**

Connect a GitHub repository once. On every push to its default branch, MobDoc reads the change,<br/>
works out which README sections it affects, rewrites only those, and commits the result.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A520-5FA04E?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-BullMQ-FF4438?logo=redis&logoColor=white)
![Convex](https://img.shields.io/badge/Convex-realtime-EE342F)
![pnpm](https://img.shields.io/badge/pnpm-10-F69220?logo=pnpm&logoColor=white)
![Status](https://img.shields.io/badge/status-in_development-orange)

[Features](#features) · [Screenshots](#screenshots) · [Architecture](#architecture) · [Getting started](#getting-started) · [Configuration](#configuration) · [API](#api-reference) · [Known issues](#known-issues)

<img src="docs/assets/landing.png" alt="MobDoc landing page with the headline 'Where your code turns into documentation with a click'" width="850" />

</div>

## Overview

READMEs go stale because updating them is a separate chore from writing code. MobDoc moves that work into the push itself: a GitHub webhook queues a job, a worker gathers context from the commit, and a language model updates the documentation.

It is built to make small, safe edits. A README of 500 characters or more is patched section by section, every patch is validated before it is committed, and a push that affects no section produces no commit.

## Features

**Documentation engine**

- **Updates on push.** A signed webhook starts a job for each push to the default branch. MobDoc's own commits are ignored, so it never triggers itself.
- **Full and patch modes.** Missing or very short READMEs are generated from a repository scan. Longer ones get targeted section edits.
- **Patch validation.** Patches that invent sections, contain placeholder or "as an AI" text, or touch _License_, _Contributing_ or the text before the first heading are rejected.
- **Provider fallback.** Up to three Gemini keys are tried first, then up to three Groq keys.
- **One-click cleanup.** Rewrites a cluttered README through OpenRouter to remove duplication.

**Dashboard**

- **Repository manager** with search, filters, pagination and a toggle per repository.
- **Live activity logs** that stream each step of a run through Convex.
- **Guided first run** that walks new users from enabling a repository to watching its first job.

**Accounts and administration**

- **GitHub sign-in**, with access tokens encrypted at rest using AES-256-GCM.
- **Free and Pro plans** with Razorpay checkout, signature verification and an append-only payment ledger.
- **Admin control center** for platform analytics, plan prices, user plans and email broadcasts.

## Screenshots

> Captured from the real client UI with mock API data and demo accounts. A text wordmark stands in for the logo file, which is not in the repository.

### Enable a repository

Turn on the toggle, and MobDoc registers the webhook and queues the first README.

<img src="docs/assets/activate-repo.gif" alt="Animation: enabling a repository, seeing the confirmation dialog, then opening the activity logs" width="850" />

### Watch a run live

Expand a log entry to follow the worker from the first fetch to the commit.

<img src="docs/assets/live-logs.gif" alt="Animation: log messages streaming into an expanded entry, ending with a Success status" width="850" />

### Send a product update

Admins pick recipients, write the announcement and review it before it is queued.

<img src="docs/assets/broadcast.gif" alt="Animation: stepping through the four-step email broadcast composer" width="850" />

### Gallery

|                                                 Repositories                                                  |                                                  Activity logs                                                  |
| :-----------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------: |
| <img src="docs/assets/dashboard.png" alt="Repository dashboard with status counts and toggles" width="420" /> |    <img src="docs/assets/logs.png" alt="Activity logs with success, skipped and failed runs" width="420" />     |
|                                            **Sign-in walkthrough**                                            |                                                   **Profile**                                                   |
| <img src="docs/assets/login.png" alt="Sign-in page with an animated demo of the push pipeline" width="420" /> | <img src="docs/assets/profile.png" alt="Account profile with repository totals and current plan" width="420" /> |
|                                                  **Pricing**                                                  |                                                   **Upgrade**                                                   |
|   <img src="docs/assets/pricing.png" alt="Pricing section comparing the Base and Pro plans" width="420" />    |       <img src="docs/assets/upgrade.png" alt="Upgrade page with monthly and yearly plans" width="420" />        |

<details>
<summary><b>Admin and mobile views</b></summary>
<br/>

|                                                            Admin analytics                                                            |                                                    Admin subscriptions                                                     |
| :-----------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------: |
| <img src="docs/assets/admin-analytics.png" alt="Admin analytics with run totals, weekly activity and top repositories" width="420" /> | <img src="docs/assets/admin-subscriptions.png" alt="Admin tools for editing plan prices and revoking plans" width="420" /> |

<div align="center">
<img src="docs/assets/mobile-dashboard.png" alt="Repository dashboard on a phone-sized screen" width="260" />
</div>

</details>

## Tech stack

| Layer              | Technologies                                                                   |
| ------------------ | ------------------------------------------------------------------------------ |
| **Client**         | React 19, Vite 7, Tailwind CSS 4, React Router 7, Framer Motion, Axios, Sonner |
| **Server**         | Node.js 20+, Express 5, Mongoose 9, JSON Web Tokens                            |
| **Jobs and cache** | BullMQ on Redis                                                                |
| **Realtime logs**  | Convex                                                                         |
| **AI**             | Google Gemini, Groq (fallback), OpenRouter (cleanup)                           |
| **Services**       | GitHub REST API and webhooks, Razorpay, Resend, PostHog, Vercel Analytics      |
| **Tooling**        | pnpm workspaces, ESLint, Prettier, Husky, lint-staged, commitlint              |

## Architecture

```mermaid
flowchart LR
    User([Developer]) --> Client["Client<br/>React + Vite"]
    GitHub[("GitHub")] -->|push webhook| API["API server<br/>Express"]
    Client -->|REST + JWT| API
    API -->|OAuth, hooks| GitHub
    API --> Mongo[("MongoDB")]
    API -->|enqueue, cache| Redis[("Redis + BullMQ")]
    Redis --> Worker["README worker"]
    Worker -->|read files, commit| GitHub
    Worker --> LLM["Gemini, then Groq"]
    Worker --> Mongo
    Worker -->|log messages| Convex[("Convex")]
    Convex -->|live query| Client
    API --> Ext["Razorpay, Resend,<br/>OpenRouter"]
```

The API and the workers share one Node.js process. MongoDB holds the durable records, and Convex holds a copy of each log plus its step-by-step messages so the browser can subscribe to them. Convex logging is best effort: if it fails, the job continues.

### From push to commit

```mermaid
sequenceDiagram
    autonumber
    participant G as GitHub
    participant A as API
    participant Q as BullMQ
    participant W as Worker
    participant L as LLM
    participant C as Convex

    G->>A: Push event
    A->>A: Verify HMAC signature
    A->>A: Check default branch, bot commit, duplicate SHA
    A->>Q: Add generate-readme job
    A-->>G: 200 OK
    Q->>W: Start job
    W->>G: Fetch commit, file tree and README
    W-->>C: Stream progress
    W->>L: Select files or map affected sections
    L-->>W: Selection
    W->>L: Generate README or section patches
    L-->>W: Markdown
    W->>G: Commit with [skip ci]
    W-->>C: Mark as success
```

### Choosing a mode

```mermaid
flowchart TD
    Start([Job starts]) --> Check{"README has at least<br/>500 characters?"}
    Check -->|No| Scan["Full mode:<br/>scan important files"]
    Scan --> Select["Small model selects files"]
    Select --> Write["Main model writes README"]
    Write --> Commit([Commit to GitHub])
    Check -->|Yes| Diff["Patch mode:<br/>fetch changed files"]
    Diff --> Map["Small model maps<br/>affected sections"]
    Map --> Any{"Any editable<br/>section affected?"}
    Any -->|No| Skip([Skip, no commit])
    Any -->|Yes| Patch["Main model patches<br/>those sections"]
    Patch --> Valid["Validate patches"]
    Valid -->|Accepted| Commit
```

### Data model

```mermaid
erDiagram
    USER ||--o{ ACTIVE_REPO : enables
    USER ||--o{ USER_LOG : has
    USER ||--o{ PAYMENT_LEDGER : has
    USER ||--o{ SUBSCRIPTION : has
    USER_LOG ||--o| CONVEX_LOG : "shares logId"
    CONVEX_LOG ||--o{ LOG_MESSAGE : streams

    USER {
        string githubUsername
        object githubAccessToken "encrypted"
        string plan
        number activeRepoLimit "null = unlimited"
        boolean admin
    }
    ACTIVE_REPO {
        number repoId
        string defaultBranch
        object sectionHashes
    }
    USER_LOG {
        string logId
        string action
        string status
        string commitId
    }
    PAYMENT_LEDGER {
        string razorpayPaymentId
        string type
        number amount "in paise"
    }
```

Plan definitions live in a separate `Plan` collection, so prices and limits can change without a deploy.

## Project structure

```text
MobDoc/
├── client/                     React single-page app
│   └── src/
│       ├── components/
│       │   ├── admin/          Analytics, broadcast, subscriptions, payments
│       │   ├── landing/        Marketing page sections
│       │   ├── repos/          Repository cards, walkthrough, plan limit dialog
│       │   ├── common/         Navigation and SEO tags
│       │   ├── ui/             Shared UI primitives
│       │   └── animate-ui/     Animated icons
│       ├── context/            Authentication state
│       ├── hooks/              Data and auth hooks
│       └── lib/
│           └── pages/          One component per route
├── server/                     Express API and background workers
│   └── src/
│       ├── controllers/        Request handlers
│       ├── routes/             Route definitions
│       ├── middlewares/        JWT and admin checks
│       ├── schema/             Mongoose models
│       ├── services/           AI providers, GitHub, email, queues
│       ├── email/              Email template and renderer
│       └── utils/              README worker, parser, validator, encryption
├── convex-server/
│   └── convex/                 Realtime schema, log functions, HTTP routes
├── docs/assets/                Images used in this README
└── package.json                Workspace scripts and Git hook tooling
```

## Getting started

### Prerequisites

- **Node.js 20+** and **pnpm 10**
- **MongoDB**, local or hosted
- **Redis**, for example through Docker
- A **[Convex](https://www.convex.dev/)** project
- A **[GitHub OAuth app](https://github.com/settings/developers)**
- At least one **Gemini** or **Groq** API key

Razorpay is used for payments, Resend for email and OpenRouter for README cleanup.

### 1. Install

```bash
git clone https://github.com/ninjakedari/MobDoc.git
cd MobDoc
pnpm install
```

### 2. Start Redis

```bash
docker run -d --name mobdoc-redis -p 6379:6379 redis
```

`server/docker.compose.yml` also defines Redis, but it mounts a `redis.conf` file that you need to supply.

### 3. Set up GitHub

Create an OAuth app with this callback URL, using the same value for `GITHUB_CALLBACK_URL`:

```text
http://localhost:3000/auth/github/callback
```

GitHub must be able to reach your server to deliver webhooks. For local work, expose port 3000 with a tunnel such as ngrok and set `BACKEND_URL` to its public address.

### 4. Configure and run

Create `server/.env` and `client/.env` as described in [Configuration](#configuration), then run each service in its own terminal:

```bash
pnpm dev:convex   # Convex functions; creates convex-server/.env.local on first run
pnpm dev:server   # API and workers on http://localhost:3000
pnpm dev:client   # Client on http://localhost:5173
```

### 5. Add plans

The upgrade page reads its plans from MongoDB, and there is no seed script. This `mongosh` example matches the prices and limits shown in the UI. Amounts are in paise.

```js
const pro = {
  currency: "INR",
  reviewLimit: 20,
  competitorLimit: 10,
  activeRepoLimit: null, // unlimited
  active: true,
};

db.plans.insertMany([
  {
    ...pro,
    planId: "pro_monthly",
    name: "Pro Monthly",
    interval: "monthly",
    amount: 49900,
    billingDays: 30,
  },
  {
    ...pro,
    planId: "pro_yearly",
    name: "Pro Yearly",
    interval: "yearly",
    amount: 399900,
    billingDays: 365,
  },
]);
```

To open the admin area, set `admin: true` on your user document.

## Configuration

### Server: `server/.env`

The server needs `MONGO_URI` and `GITHUB_TOKEN_SECRET` to start, and the `JWT_SECRET`, `FRONTEND_URL`, `BACKEND_URL` and `GITHUB_*` values for sign-in and webhooks. Convex, Razorpay, Resend and the AI keys can be added later; only the features that use them fail until then.

| Variable                                   | Purpose                                             | Default                                     |
| ------------------------------------------ | --------------------------------------------------- | ------------------------------------------- |
| `PORT`                                     | API port                                            | `3000`                                      |
| `MONGO_URI`                                | MongoDB connection string                           |                                             |
| `BACKEND_URL`                              | Public server address, used for webhooks            |                                             |
| `FRONTEND_URL`                             | Client address, used after sign-in                  |                                             |
| `JWT_SECRET`                               | Signs and verifies session tokens                   |                                             |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | OAuth app credentials                               |                                             |
| `GITHUB_CALLBACK_URL`                      | OAuth callback address                              |                                             |
| `GITHUB_WEBHOOK_SECRET`                    | Signs and verifies push webhooks                    |                                             |
| `GITHUB_TOKEN_SECRET`                      | Encryption key for GitHub tokens: 64 hex characters |                                             |
| `REDIS_HOST`, `REDIS_PORT`                 | Redis address                                       | `localhost`, `6379`                         |
| `REDIS_USERNAME`, `REDIS_PASSWORD`         | Redis credentials                                   | `default`, none                             |
| `CONVEX_URL`                               | Convex deployment address                           |                                             |
| `GEMINI_API_KEY1` to `GEMINI_API_KEY3`     | Gemini keys, tried in order                         |                                             |
| `GEMINI_MODEL`, `GEMINI_MODEL_MINI`        | Gemini models                                       | `gemini-3.5-flash`, `gemini-3.1-flash-lite` |
| `GROQ_API_KEY1` to `GROQ_API_KEY3`         | Groq keys, tried after Gemini                       |                                             |
| `GROQ_MODEL`                               | Main Groq model                                     | `openai/gpt-oss-120b`                       |
| `OPENROUTER_API_KEY`                       | Required for README cleanup                         |                                             |
| `OPENROUTER_CLEANUP_MODEL`                 | Cleanup model                                       | `qwen/qwen3-32b`                            |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`   | Razorpay credentials                                |                                             |
| `RAZORPAY_WEBHOOK_SECRET`                  | Verifies Razorpay webhooks                          |                                             |
| `RESEND_API_KEY`                           | Resend key for broadcasts                           |                                             |
| `README_FILE_NAME`                         | File that push jobs update                          | `README.md`                                 |
| `DISABLE_PLAN_RESTRICTIONS`                | Set to `true` to lift the active repository limit   |                                             |

Generate a value for `GITHUB_TOKEN_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Client: `client/.env`

```dotenv
VITE_BACKEND_URL=http://localhost:3000
VITE_CONVEX_URL=https://your-deployment.convex.cloud

# Optional
VITE_PUBLIC_POSTHOG_PROJECT_TOKEN=
VITE_PUBLIC_POSTHOG_HOST=
VITE_DISABLE_PLAN_RESTRICTIONS=false
```

The API accepts browser requests only from `http://localhost:5173`. To deploy the client elsewhere, update the CORS origin in [`server/src/index.js`](server/src/index.js).

## Usage

1. **Sign in** with GitHub. MobDoc requests the `repo`, `read:user` and `user:email` scopes.
2. **Enable a repository** on the Repositories page. You need admin access to it, because MobDoc creates a webhook. Forks are not listed.
3. **Push to the default branch.** Pushes to other branches are ignored.
4. **Follow the run** under Activity Logs, then open the commit from the log entry.
5. **Clean up** an enabled repository's README at any time with the brush button on its card.

MobDoc skips any push whose latest commit message contains `[skip ci]` or `auto-update README`.

### Plans

|                     | Base |                Pro                |
| ------------------- | :--: | :-------------------------------: |
| Active repositories |  5   |             Unlimited             |
| Project reviews     |  1   |           20 per month            |
| Competitor analyses |  1   |           10 per month            |
| Price               | Free | ₹499 per month or ₹3,999 per year |

These are the plans shown in the UI. Only the active repository limit is enforced today; project reviews and competitor analyses have quotas but no feature behind them yet.

### Scripts

| Command                                                 | What it does                        |
| ------------------------------------------------------- | ----------------------------------- |
| `pnpm dev:client`, `pnpm dev:server`, `pnpm dev:convex` | Start a service in development      |
| `pnpm build:client`                                     | Build the client for production     |
| `pnpm start:server`                                     | Start the API without file watching |
| `pnpm --filter client lint`                             | Lint the client                     |

## API reference

Protected routes expect an `Authorization: Bearer <token>` header.

| Method   | Path                                 | Access           | Purpose                                     |
| -------- | ------------------------------------ | ---------------- | ------------------------------------------- |
| `GET`    | `/health`                            | Public           | Process status                              |
| `GET`    | `/auth/github`                       | Public           | Start GitHub sign-in                        |
| `GET`    | `/auth/github/callback`              | Public           | Finish GitHub sign-in                       |
| `POST`   | `/auth/verify`                       | User             | Current user for a session token            |
| `POST`   | `/auth/dismiss-repos-notification`   | User             | Dismiss the deactivated repositories notice |
| `DELETE` | `/auth/delete`                       | User             | Delete the account and its webhooks         |
| `GET`    | `/api/github/getGithubRepos`         | User             | List repositories                           |
| `POST`   | `/api/github/addRepoActivity`        | User             | Enable a repository                         |
| `POST`   | `/api/github/deactivateRepoActivity` | User             | Disable a repository                        |
| `POST`   | `/api/github/cleanUpReadme`          | User             | Clean up a README                           |
| `GET`    | `/api/github/fetchUserLogs`          | User             | Ten most recent logs                        |
| `POST`   | `/api/github/webhookhandler`         | GitHub signature | Receive push events                         |

<details>
<summary><b>Payment, email, admin and Convex routes</b></summary>
<br/>

| Method  | Path                                    | Access             | Purpose                            |
| ------- | --------------------------------------- | ------------------ | ---------------------------------- |
| `GET`   | `/api/payments/plans`                   | Public             | List active plans                  |
| `GET`   | `/api/payments/my-plan`                 | User               | Current plan and usage             |
| `POST`  | `/api/payments/create-order`            | User               | Create a Razorpay order            |
| `POST`  | `/api/payments/verify`                  | User               | Verify a payment and activate Pro  |
| `GET`   | `/api/payments/reset-user-subscription` | Admin              | Queue plan expiry and usage resets |
| `POST`  | `/api/webhook/razorpay`                 | Razorpay signature | Handle captured payments           |
| `GET`   | `/api/payments/admin/analytics`         | Admin              | Revenue and payment events         |
| `GET`   | `/api/payments/admin/users`             | Admin              | Search users by plan               |
| `POST`  | `/api/payments/admin/revoke-plan`       | Admin              | Move a user to the free plan       |
| `PATCH` | `/api/payments/admin/update-plan-price` | Admin              | Change a plan price                |
| `GET`   | `/api/github/admin/analytics`           | Admin              | Platform analytics                 |
| `GET`   | `/api/email/recipients`                 | Admin              | Eligible broadcast recipients      |
| `POST`  | `/api/email/send`                       | Admin              | Queue a broadcast                  |
| `GET`   | `/api/email/queue-status`               | Admin              | Email queue counts                 |
| `GET`   | `/api/convex/test`                      | Public             | Check the Convex connection        |
| `GET`   | `/api/convex/tasks`                     | Public             | List sample tasks                  |

</details>

## Security

- GitHub access tokens are encrypted with AES-256-GCM before they are stored.
- GitHub and Razorpay webhooks are verified with HMAC-SHA256 signatures.
- Session tokens are JWTs with a seven-day lifetime.
- Payments are checked against the order's owner, plan, amount and currency, and each payment ID is processed once.
- Repository content is sent to the configured AI providers. Consider this before enabling private repositories.

## Known issues

- The files in `client/public`, including the logo, are not in the repository, so those images appear broken.
- Broadcast emails are sent from `MobDOC`, which is not a valid sender address. Set a verified address in [`email.service.js`](server/src/services/email.service.js) before using them.
- The main button in the announcement email links to a placeholder address, set in [`template.renderer.js`](server/src/email/template.renderer.js).
- `server/docker.compose.yml` needs a `redis.conf` file that is not in the repository.
- The root scripts `dev:seo` and `build:seo` point to a `seo-client` package that does not exist.
- `pnpm --filter client lint` reports existing errors.
- There are no automated tests.

## Contributing

1. Create a branch from `main`.
2. Make your change. On commit, Husky formats staged files with Prettier and lints client code with ESLint.
3. Write commit messages in the [Conventional Commits](https://www.conventionalcommits.org/) format, such as `fix: correct OAuth callback route`. commitlint enforces this.
4. Open a pull request that explains the change.

The [known issues](#known-issues) are a good place to start.

## License

The root `package.json` declares the ISC license. The repository does not include a `LICENSE` file yet.
