# Repository Guidelines

## Project Structure & Module Organization
- Root: deployment scripts (`deploy.ts`, `check-balance.ts`, `get-wallet-address.ts`), shared config (`deployment.json`), and quick-start notes. Wallet and contract addresses live in `.env`.
- `contract/`: Compact contract source (`src/escrow.compact`, `src/witnesses.ts`) plus generated managed bindings under `src/managed/escrow/contract/`.
- `sdk/`: TypeScript helpers that wrap the contract for off-chain use; builds to `dist/`.
- `example-dapp/`: Vite + React example client consuming the SDK. Static assets under `public/`.
- `midnight-level-db/` and `coin-tracking.json` (when present) store local private state; keep them out of version control unless explicitly needed.

## Build, Test, and Development Commands
- `npm run deploy`: Runs `deploy.ts` with `tsx`; deploys/updates the escrow contract and exercises create/release flows.
- `npm run build:contract`: From root, compiles the Compact contract and TypeScript bindings.
- `npm run build:sdk`: Builds the SDK TypeScript output to `dist/`.
- `cd example-dapp && npm run dev`: Starts the Vite dev server on port 3000; `npm run build` for a production bundle.
- Lint locally where available (`cd contract && npm run lint`, `cd sdk && npm run lint`, `cd example-dapp && npm run lint`).

## Coding Style & Naming Conventions
- TypeScript + ESM throughout; prefer 2-space indentation, semicolons, and explicit imports. Keep async flows `async/await` rather than nested promises.
- Contract code: keep `escrow.compact` pure and deterministic; witness logic in `witnesses.ts` should stay minimal and side-effect free.
- Name files and exports descriptively (`createEscrow`, `releaseEscrowWitness`); use PascalCase for types, camelCase for functions/variables, and CONST_CASE for config.

## Testing Guidelines
- Jest is available in `contract/` and `sdk/`; add focused unit tests near the code under `src/` (e.g., `__tests__/*.spec.ts`) and run with `npx jest` inside the package until dedicated scripts are added.
- For the example dApp, prefer integration checks via Vite preview plus manual contract interactions; stub network calls where possible.
- Aim to cover coin selection, commitment insertion, and transaction qualification logic; include fixtures for ledger/indexer responses to avoid live network reliance.

## Commit & Pull Request Guidelines
- Follow the existing style: short, imperative summaries (e.g., `fix package system`, `example dapp fixed`). Reference issues in the body when applicable.
- PRs should describe scope, testing performed, and any contract/interface changes. Include reproduction steps or screenshots for dApp/UI changes, and note new env vars or files created (e.g., `coin-tracking.json`).
- Before merging, ensure `deploy.ts` still runs end-to-end in a fresh state directory and that lint/build steps pass.

## Security & Configuration Tips
- Keep secrets (wallet seeds, RPC URLs) in `.env`; never commit them. Expect `WALLET_SEED` and optional `CONTRACT_ADDRESS`.
- Generated state stores (`midnight-level-db/*`, `coin-tracking.json`) may contain sensitive commitments—treat as local-only unless explicitly sanitized.
- When testing against TestNet endpoints, avoid hard-coding private keys in client code; use environment injection or runtime prompts instead.
