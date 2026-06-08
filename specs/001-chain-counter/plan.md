# Implementation Plan: Chain Counter Stage 1

## Technical Stack

- React + TypeScript + Vite
- wagmi + viem + TanStack Query
- Tailwind CSS and project CSS
- Solidity `Counter` contract
- Docker Compose
- Anvil local blockchain

## Architecture

- `src/blockchain`: chain, ABI, deployment, explorer configuration
- `src/app/providers`: wagmi and query providers
- `src/features/wallet`: wallet and network guard UI
- `src/features/counter`: counter, lifecycle, transaction, contract info, learning notes UI
- `src/shared`: common UI and formatting/error/lifecycle helpers
- `contracts`: Solidity source
- `scripts`: local deployment automation

## Validation

- Unit tests cover pure helper behavior.
- Build/typecheck/lint validate frontend correctness.
- Docker Compose validates local app and Anvil startup when Docker daemon is available.
- MetaMask remains a documented manual QA flow.
