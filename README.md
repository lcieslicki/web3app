# Chain Counter

Chain Counter is a small React + TypeScript Web3 learning dApp. It demonstrates the transaction lifecycle end to end: connect MetaMask, validate the local chain, read `count()`, send `increment()`, confirm in MetaMask, wait for a receipt, refresh state, and inspect the last transaction.

![Chain Counter user flow](docs/screens.png)


## Stack

- React, TypeScript, Vite
- wagmi, viem, TanStack Query
- Tailwind CSS plus project CSS
- Solidity Counter contract
- Docker Compose with app and Anvil services

## Local Network

- Network name: Anvil Local
- RPC URL: `http://localhost:8545`
- Chain ID: `31337`
- Currency symbol: `ETH`

Local Anvil accounts are deterministic development accounts with test ETH. They are not real wallets and do not need faucet coins.

## Run With Docker

```bash
docker compose up --build
```

The app is served at `http://localhost:5173` and Anvil at `http://localhost:8545`.

The Anvil service is built from `Dockerfile.anvil` with the official Foundry installer. This avoids depending on GitHub Container Registry image tags during `docker compose up`.

In another terminal, confirm Anvil is responding:

```bash
curl -fsS -X POST http://localhost:8545 \
  -H "content-type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"eth_chainId","params":[]}'
```

## Deploy The Counter Contract

Start Docker first so Anvil is running. Copy one local Anvil private key from `docker compose logs anvil` and pass it only as an environment variable:

```bash
ANVIL_PRIVATE_KEY=0xLOCAL_ANVIL_PRIVATE_KEY \
docker compose exec -e ANVIL_PRIVATE_KEY app npm run contract:deploy:local
```

The deployment script compiles `contracts/Counter.sol`, deploys it to Anvil, and writes the address to `src/blockchain/deployments/local.json`. The frontend reads this file; UI components do not hardcode contract addresses. `local.json` is gitignored; see `local.sample.json` for the expected shape.

Inside Docker, the deploy script automatically uses `http://anvil:8545`. When run directly on the host, it uses `http://127.0.0.1:8545`. You can override either mode with `ANVIL_RPC_URL`.

## MetaMask Manual Test

Use a separate Chrome, Brave, or Chromium browser profile. Do not use your real wallet.

1. Create a new browser profile, for example `Web3 Test`.
2. Install MetaMask in that profile.
3. Create or import a test-only wallet.
4. Add Anvil Local:
   - RPC URL: `http://localhost:8545`
   - Chain ID: `31337`
   - Currency symbol: `ETH`
5. Import a local Anvil account using a private key printed by Anvil.
6. Open `http://localhost:5173`.
7. Connect MetaMask.
8. Confirm the wallet card shows address, chain ID, and balance.
9. Confirm the counter value is visible.
10. Click **Increment counter**.
11. Confirm the transaction in MetaMask.
12. Confirm the UI moves through pending and confirmed states.
13. Confirm the counter value increases.
14. Reject a transaction in MetaMask and confirm the app shows a readable rejection error.
15. Switch MetaMask to another network and confirm the Network Guard blocks writes.

## Useful Commands

```bash
docker compose up --build
docker compose down
docker compose exec app npm run typecheck
docker compose exec app npm run lint
docker compose exec app npm run test
docker compose exec app npm run build
ANVIL_PRIVATE_KEY=0xLOCAL_ANVIL_PRIVATE_KEY docker compose exec -e ANVIL_PRIVATE_KEY app npm run contract:deploy:local
```

Host-side `npm install` is optional and only useful for editor tooling or quick local validation. The intended development runtime is Docker Compose.

## Read Calls vs Write Transactions

`count()` is a read call. It asks an RPC node for current state and does not require gas or MetaMask confirmation.

`increment()` is a write transaction. It changes contract state, requires MetaMask confirmation, consumes local test ETH for gas, and only updates the UI after a block confirmation.

MetaMask transaction confirmation is not the same as an ERC-20 `approve()`. MetaMask confirmation approves sending a blockchain transaction from your wallet. ERC-20 `approve()` is a token contract method that grants allowance to another address. Chain Counter does not use ERC-20 tokens or approvals.

## Known Limitations

- Stage 1 targets local Anvil only.
- Local Anvil does not have a block explorer, so explorer links are disabled in local mode.
- MetaMask testing is manual and intentionally outside Docker.
