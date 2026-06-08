# Feature Specification: Chain Counter Stage 1

## User Scenarios

- A learner opens Chain Counter and sees a local Anvil learning dashboard.
- A learner connects a test MetaMask wallet from a separate browser profile.
- The app validates that the wallet is on chain ID `31337`.
- The app reads `count()` from the deployed Counter contract.
- The learner sends `increment()`, confirms in MetaMask, waits for a receipt, and sees the counter refresh.
- The app handles missing contract deployment, wrong network, user rejection, insufficient funds, RPC errors, and failed transactions with readable messages.

## Requirements

- The MVP supports local Anvil only.
- Docker Compose must provide an app service on `5173` and an Anvil service on `8545`.
- MetaMask must not run in Docker.
- Contract addresses must come from `src/blockchain/deployments/local.json`.
- Writes require wallet connection and correct network.
- Reads are allowed when RPC and contract address are configured.
- No backend, database, login, NFT, token approval, or public testnet runtime is included in Stage 1.

## Success Criteria

- `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` pass.
- Docker Compose starts when Docker is available.
- The app renders the disconnected and missing-deployment state before contract deployment.
- The deployment script writes a frontend-readable contract address.
- Manual MetaMask QA is documented.
