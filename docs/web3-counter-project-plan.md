# Web3 Counter dApp - Project Plan

## 1. Project Overview

Build a small Web3 learning application that demonstrates the full lifecycle of a blockchain transaction from a React frontend.

The application should allow the user to:

- connect a MetaMask wallet,
- verify the selected blockchain network,
- read a counter value from a smart contract,
- send an `increment()` transaction,
- approve/sign the transaction in MetaMask,
- track transaction status,
- refresh on-chain state after confirmation,
- open the transaction in a block explorer when using a public testnet.

The project is intentionally simple from the domain perspective. The goal is not to build a production product, but to understand the fundamental Web3 building blocks:

- wallet connection,
- injected providers,
- RPC calls,
- smart contract reads,
- smart contract writes,
- gas fees,
- transaction hash,
- transaction receipt,
- block confirmation,
- immutable on-chain state,
- difference between a local blockchain and a public testnet.

The app should be implemented as a web application using React, TypeScript, Vite, wagmi, and viem.

The development environment should run through Docker. MetaMask should not use the developer's personal wallet. Instead, use a dedicated browser profile with a separate test-only MetaMask wallet.

---

## 2. Core Technical Decisions

### 2.1 Application Type

Use a browser-based React dApp.

This is the best fit because MetaMask is primarily used as a browser extension and wagmi provides React hooks for wallet and contract interactions.

### 2.2 Blockchain Strategy

Use two blockchain environments:

1. Local blockchain for development.
2. Public testnet for final demo.

Local blockchain:

- Anvil from Foundry.
- Runs in Docker.
- Chain ID: `31337`.
- RPC URL: `http://localhost:8545`.
- Provides pre-funded test accounts automatically.
- No faucet required.

Public testnet:

- Recommended: Sepolia or Base Sepolia.
- Requires testnet ETH from a faucet.
- Used to demonstrate a real transaction on a public chain.
- Enables block explorer links.

### 2.3 Wallet Strategy

Use a separate browser profile for MetaMask.

Recommended browser setup:

- Chrome, Chromium, or Brave.
- Dedicated profile name: `Web3 Test`.
- Separate MetaMask installation.
- Separate seed phrase.
- No real assets.
- No personal wallet import.

Do not use the developer's real MetaMask wallet for this project.

### 2.4 Docker Strategy

Docker should run:

- React/Vite dev server,
- Anvil local blockchain,
- optional contract deployment scripts,
- optional test runner.

The browser itself does not need to run in Docker. Keeping MetaMask in a normal browser profile is simpler, more stable, and easier to debug.

---

## 3. Target Tech Stack

Frontend:

- React
- TypeScript
- Vite
- wagmi
- viem
- TanStack Query
- CSS Modules, Tailwind, or plain CSS

Blockchain:

- Solidity
- Foundry or Hardhat
- Anvil local node

Development environment:

- Docker
- Docker Compose
- Node.js 22 Alpine image
- Foundry Docker image

Testing:

- Vitest for unit tests
- React Testing Library for component tests
- Optional Playwright for browser-level tests without MetaMask automation

---

## 4. High-Level User Flow

```text
Open app
  -> connect MetaMask
  -> validate network
  -> read counter from contract
  -> click Increment
  -> approve transaction in MetaMask
  -> receive transaction hash
  -> wait for transaction receipt
  -> refresh counter value
  -> show confirmed transaction
```

---

## 5. Application Screens

The application can be a single-page app.

### 5.1 Header

Display:

- app name: `Chain Counter`,
- short subtitle,
- active network status,
- wallet connection status.

Example:

```text
Chain Counter
A minimal React dApp for learning wallet transactions and smart contract interactions.
```

### 5.2 Wallet Card

States:

1. Disconnected
2. Connected
3. Wrong network
4. Connecting
5. Error

Disconnected state:

```text
Wallet not connected
[Connect MetaMask]
```

Connected state:

```text
Connected wallet
Address: 0x1234...abcd
Network: Anvil Local
Balance: 9999.99 ETH
[Disconnect]
```

Wrong network state:

```text
Wrong network
Expected: Anvil Local or Sepolia
Current: Ethereum Mainnet
[Switch Network]
```

### 5.3 Contract Card

Display:

- contract name,
- contract address,
- chain ID,
- explorer link when available.

Example:

```text
Smart Contract
Name: Counter
Address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
Chain ID: 31337
```

### 5.4 Counter Card

Display:

- current counter value,
- loading state,
- refresh button,
- increment button.

Example:

```text
Current on-chain counter
42
[Refresh]
[Increment counter]
```

### 5.5 Transaction Status Card

Display:

- last transaction hash,
- status,
- confirmation state,
- error message,
- explorer link when available.

Statuses:

- idle,
- waiting for wallet approval,
- transaction submitted,
- waiting for confirmation,
- confirmed,
- failed,
- rejected by user.

Example:

```text
Last transaction
Hash: 0xabc...def
Status: Confirmed
[Open in explorer]
```

---

## 6. Smart Contract Requirements

Create a minimal Counter smart contract.

### 6.1 Solidity Contract

File:

```text
contracts/Counter.sol
```

Implementation:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public count;

    event CounterIncremented(address indexed sender, uint256 newValue);

    function increment() external {
        count += 1;
        emit CounterIncremented(msg.sender, count);
    }
}
```

### 6.2 Required Contract Functions

Required read function:

```solidity
function count() external view returns (uint256);
```

Required write function:

```solidity
function increment() external;
```

Required event:

```solidity
event CounterIncremented(address indexed sender, uint256 newValue);
```

### 6.3 Why This Contract Is Enough

This contract demonstrates:

- reading public on-chain state,
- writing new state through a transaction,
- paying gas,
- receiving transaction confirmation,
- immutable transaction history,
- event emission.

---

## 7. Project Structure

Recommended structure:

```text
.
├── docker-compose.yml
├── Dockerfile
├── package.json
├── vite.config.ts
├── index.html
├── contracts/
│   └── Counter.sol
├── scripts/
│   ├── deploy-local.ts
│   └── deploy-testnet.ts
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── app/
│   │   └── providers/
│   │       └── Web3Provider.tsx
│   ├── blockchain/
│   │   ├── chains.ts
│   │   ├── contracts.ts
│   │   ├── counterAbi.ts
│   │   └── explorer.ts
│   ├── features/
│   │   ├── wallet/
│   │   │   ├── ConnectWalletCard.tsx
│   │   │   ├── NetworkGuard.tsx
│   │   │   └── WalletStatus.tsx
│   │   └── counter/
│   │       ├── CounterCard.tsx
│   │       └── TransactionStatusCard.tsx
│   ├── shared/
│   │   ├── formatAddress.ts
│   │   ├── formatBalance.ts
│   │   └── invariant.ts
│   └── styles/
│       └── global.css
└── README.md
```

---

## 8. Docker Requirements

### 8.1 Docker Compose

Create `docker-compose.yml`:

```yaml
services:
  app:
    image: node:22-alpine
    working_dir: /app
    command: sh -c "npm install && npm run dev -- --host 0.0.0.0"
    ports:
      - "5173:5173"
    volumes:
      - .:/app
      - node_modules:/app/node_modules
    environment:
      VITE_CHAIN_MODE: local
      VITE_LOCAL_RPC_URL: http://localhost:8545
      VITE_LOCAL_CHAIN_ID: 31337
    depends_on:
      - anvil

  anvil:
    image: ghcr.io/foundry-rs/foundry:latest
    command: >
      anvil
      --host 0.0.0.0
      --port 8545
      --chain-id 31337
    ports:
      - "8545:8545"

volumes:
  node_modules:
```

### 8.2 Expected Local URLs

React app:

```text
http://localhost:5173
```

Local RPC:

```text
http://localhost:8545
```

Local chain ID:

```text
31337
```

---

## 9. Environment Variables

Create `.env.example`:

```env
VITE_CHAIN_MODE=local

VITE_LOCAL_RPC_URL=http://localhost:8545
VITE_LOCAL_CHAIN_ID=31337

VITE_SEPOLIA_RPC_URL=https://sepolia.example-rpc-provider.com/YOUR_KEY
VITE_COUNTER_CONTRACT_ADDRESS=
```

Create `.env.local` for local development:

```env
VITE_CHAIN_MODE=local
VITE_LOCAL_RPC_URL=http://localhost:8545
VITE_LOCAL_CHAIN_ID=31337
VITE_COUNTER_CONTRACT_ADDRESS=0xLocalCounterContractAddress
```

Create `.env.testnet` or similar for public testnet:

```env
VITE_CHAIN_MODE=sepolia
VITE_SEPOLIA_RPC_URL=https://sepolia.example-rpc-provider.com/YOUR_KEY
VITE_COUNTER_CONTRACT_ADDRESS=0xSepoliaCounterContractAddress
```

Important note:

All variables prefixed with `VITE_` are exposed to the browser bundle. Do not put private keys or secrets into frontend environment variables.

---

## 10. MetaMask Test Browser Profile

### 10.1 Browser Profile Setup

Create a dedicated browser profile:

```text
Profile name: Web3 Test
Purpose: isolated MetaMask testing
```

Install MetaMask only in this profile.

Create a new test wallet or import only local/testnet accounts.

Rules:

- never import a real wallet,
- never use mainnet funds,
- never reuse the test seed phrase for anything important,
- keep the profile isolated from daily browsing.

### 10.2 Local Anvil Network in MetaMask

Add custom network:

```text
Network name: Anvil Local
RPC URL: http://localhost:8545
Chain ID: 31337
Currency symbol: ETH
Block explorer URL: empty
```

### 10.3 Import Anvil Account

Anvil prints pre-funded accounts and private keys on startup.

Import one private key into MetaMask in the test browser profile.

Example only:

```text
Private key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478c...
```

Do not use this key on any public network with real funds.

---

# 11. Project Stages

The project should be implemented in three clear stages.

---

## Stage 1 - Local Dockerized dApp With Anvil

### Goal

Create a fully working local environment where the React app connects to MetaMask and interacts with a Counter contract deployed to a local Anvil blockchain.

No public testnet is required in this stage.

### Deliverables

- Docker Compose setup.
- React + TypeScript + Vite app.
- wagmi + viem configuration.
- Local Anvil blockchain.
- Counter smart contract.
- Local deployment script.
- Dedicated browser profile with MetaMask connected to Anvil.
- Ability to read and increment the counter locally.

### Tasks

#### 1. Initialize the React project

Create a Vite React TypeScript app.

Expected command:

```bash
npm create vite@latest . -- --template react-ts
```

Install dependencies:

```bash
npm install wagmi viem @tanstack/react-query
```

Optional UI dependencies may be added only if needed.

#### 2. Add Docker Compose

Create `docker-compose.yml` with two services:

- `app`,
- `anvil`.

The `app` service should expose port `5173`.

The `anvil` service should expose port `8545`.

#### 3. Add smart contract

Create:

```text
contracts/Counter.sol
```

Use the Counter implementation from this document.

#### 4. Add deployment script

Create:

```text
scripts/deploy-local.ts
```

The script should:

- connect to `http://localhost:8545`,
- use one of Anvil's pre-funded private keys,
- deploy the Counter contract,
- write the deployed address to a local deployment file.

Suggested output file:

```text
src/blockchain/deployments/local.json
```

Expected JSON shape:

```json
{
  "chainId": 31337,
  "counterAddress": "0x0000000000000000000000000000000000000000"
}
```

#### 5. Configure wagmi

Create:

```text
src/blockchain/chains.ts
src/app/providers/Web3Provider.tsx
```

`chains.ts` should define Anvil Local:

```ts
import type { Chain } from 'viem';

export const anvilLocal = {
  id: 31337,
  name: 'Anvil Local',
  nativeCurrency: {
    name: 'Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ['http://localhost:8545'],
    },
  },
} as const satisfies Chain;
```

`Web3Provider.tsx` should configure:

- wagmi config,
- injected connector,
- QueryClientProvider,
- WagmiProvider.

#### 6. Implement wallet UI

Create:

```text
src/features/wallet/ConnectWalletCard.tsx
src/features/wallet/WalletStatus.tsx
src/features/wallet/NetworkGuard.tsx
```

Required behavior:

- connect MetaMask,
- disconnect wallet,
- show account address,
- show network name,
- show native token balance,
- detect wrong network,
- allow switching to Anvil Local when possible.

#### 7. Implement counter UI

Create:

```text
src/features/counter/CounterCard.tsx
src/features/counter/TransactionStatusCard.tsx
```

Required behavior:

- read `count` from the contract,
- show loading state,
- show error state,
- send `increment()` transaction,
- wait for transaction receipt,
- disable button while transaction is pending,
- refresh counter after confirmation,
- show transaction hash.

#### 8. Add basic error handling

Handle at least:

- wallet not installed,
- user rejected request,
- wrong network,
- insufficient funds,
- contract address missing,
- RPC unavailable,
- transaction failed.

#### 9. Manual test checklist

Verify:

- app starts with `docker compose up`,
- MetaMask connects from the dedicated browser profile,
- Anvil Local network can be selected,
- imported Anvil account has ETH,
- counter value is readable,
- `increment()` opens MetaMask confirmation,
- transaction confirms,
- counter increases after confirmation.

### Stage 1 Acceptance Criteria

Stage 1 is complete when:

- the app runs with Docker Compose,
- the user can connect MetaMask from the test browser profile,
- the app detects the Anvil network,
- the app reads the deployed Counter contract,
- the user can increment the counter,
- the UI shows transaction status and confirmation,
- no real wallet or real funds are used.

---

## Stage 2 - Public Testnet Demo

### Goal

Deploy the Counter contract to a public testnet and run the same React app against that deployed contract.

This stage demonstrates real public blockchain behavior:

- public RPC,
- public transaction hash,
- block explorer,
- testnet gas fees,
- real confirmation delay.

### Deliverables

- Public testnet configuration.
- Testnet wallet with test ETH.
- Counter contract deployed to Sepolia or Base Sepolia.
- Updated app configuration for testnet.
- Explorer links for contract and transactions.
- README section explaining local vs public testnet differences.

### Tasks

#### 1. Choose public testnet

Recommended options:

- Sepolia,
- Base Sepolia.

For interview preparation, Sepolia is a safe default because it is widely recognized in the Ethereum ecosystem.

#### 2. Prepare MetaMask test wallet

In the same dedicated browser profile:

- add/select Sepolia network,
- use the same test wallet or create a separate test account,
- get testnet ETH from a faucet.

Important:

- testnet ETH is required for gas fees,
- testnet ETH has no real financial value,
- never use real mainnet funds.

#### 3. Add testnet RPC config

Update environment variables:

```env
VITE_CHAIN_MODE=sepolia
VITE_SEPOLIA_RPC_URL=https://sepolia.example-rpc-provider.com/YOUR_KEY
VITE_COUNTER_CONTRACT_ADDRESS=0xSepoliaCounterContractAddress
```

Update wagmi config to support both:

- Anvil Local,
- Sepolia.

#### 4. Add block explorer helpers

Create:

```text
src/blockchain/explorer.ts
```

Required helpers:

```ts
export function getTransactionExplorerUrl(chainId: number, hash: string): string | null {
  // Return explorer URL for supported public testnets.
  // Return null for local Anvil.
}

export function getAddressExplorerUrl(chainId: number, address: string): string | null {
  // Return address/contract explorer URL for supported public testnets.
  // Return null for local Anvil.
}
```

For Sepolia, the explorer base URL should be:

```text
https://sepolia.etherscan.io
```

#### 5. Deploy contract to testnet

Create:

```text
scripts/deploy-testnet.ts
```

The script should:

- read RPC URL from environment,
- read deployer private key from a non-frontend environment variable,
- deploy Counter,
- output contract address,
- optionally write deployment JSON.

Important security rule:

Private keys must never be exposed through `VITE_` variables.

Use something like:

```env
DEPLOYER_PRIVATE_KEY=0x...
SEPOLIA_RPC_URL=https://...
```

Do not commit private keys.

#### 6. Update UI for explorer links

When running on a public testnet, show:

- contract explorer link,
- transaction explorer link.

When running on local Anvil, hide explorer links or show `Explorer not available for local chain`.

#### 7. Improve transaction status display

Show detailed lifecycle:

```text
Waiting for wallet approval
Transaction submitted
Waiting for confirmation
Confirmed
Failed
Rejected by user
```

Also show:

- transaction hash,
- block number if available,
- gas used if available in receipt,
- explorer link when available.

#### 8. Manual test checklist

Verify:

- app can switch from local mode to testnet mode,
- MetaMask is connected to Sepolia,
- test wallet has testnet ETH,
- contract address is configured,
- counter value is readable,
- `increment()` triggers MetaMask,
- transaction appears in explorer,
- UI changes to confirmed after receipt,
- counter value updates after confirmation.

### Stage 2 Acceptance Criteria

Stage 2 is complete when:

- the Counter contract is deployed on a public testnet,
- the app reads the public testnet contract,
- the app sends and confirms a public testnet transaction,
- the transaction can be opened in a block explorer,
- the app clearly handles gas fee and pending confirmation states,
- the README explains how to get testnet ETH and why it is required.

---

## Stage 3 - Interview-Ready Polish, Documentation, and AI Agent Handoff

### Goal

Make the project clean, understandable, and suitable as interview preparation material. The final repository should be easy for another developer, interviewer, or AI coding agent to understand.

### Deliverables

- Polished UI.
- Clean component structure.
- README with explanations.
- Troubleshooting section.
- Manual test scenarios.
- Optional automated tests.
- Optional event reading.
- Clear learning notes for interview discussion.

### Tasks

#### 1. Refactor for clarity

Ensure that:

- blockchain config is isolated in `src/blockchain`,
- wallet UI is isolated in `src/features/wallet`,
- counter UI is isolated in `src/features/counter`,
- formatting helpers are isolated in `src/shared`,
- components are small and focused,
- TypeScript types are explicit where useful,
- no private keys are committed.

#### 2. Add README

Create or update:

```text
README.md
```

Required sections:

```text
# Chain Counter

## What this project demonstrates
## Tech stack
## Architecture
## Local development with Docker
## MetaMask test browser profile
## Local Anvil setup
## Public testnet setup
## Environment variables
## How to deploy the contract locally
## How to deploy the contract to testnet
## How transaction lifecycle works
## Read vs write contract calls
## RPC explanation
## Gas fee explanation
## Troubleshooting
## Interview notes
```

#### 3. Add interview notes

Add a section explaining the following concepts in practical terms:

##### Wallet connection

Explain that the wallet exposes accounts and signs transactions, but the app cannot move funds without user approval.

##### Read call

Explain that reading contract state does not require gas and does not require a wallet signature.

##### Write transaction

Explain that writing to a contract requires a signed transaction and gas payment.

##### RPC node

Explain that the app communicates with a blockchain node through RPC.

##### Transaction hash

Explain that after broadcasting a transaction, the app receives a hash before the transaction is confirmed.

##### Transaction receipt

Explain that the receipt confirms whether the transaction was included in a block and whether it succeeded.

##### Immutability

Explain that historical transactions cannot be edited. New transactions can only create new state changes.

##### MetaMask approval vs ERC-20 approval

Clarify that confirming an `increment()` transaction in MetaMask is not the same as calling ERC-20 `approve()`.

`Counter.increment()` requires transaction confirmation and gas, but it does not grant any token spending permission.

#### 4. Add troubleshooting

Include common issues:

```text
MetaMask is not detected
Wrong network selected
Anvil account has no ETH
Anvil restarted and contract address changed
Contract address is missing
RPC connection failed
User rejected transaction
Insufficient funds for gas
Transaction stuck pending
Counter does not refresh after confirmation
```

#### 5. Add optional event reading

Optional enhancement:

Read `CounterIncremented` events and show the last few increments.

UI example:

```text
Recent increments
0x1234...abcd incremented counter to 43
0x9876...ffff incremented counter to 42
```

This is optional but useful because it introduces event logs.

#### 6. Add optional tests

Suggested tests:

- format address helper,
- explorer URL helper,
- missing contract address handling,
- wallet disconnected UI,
- transaction status rendering.

Do not spend too much time automating MetaMask browser interactions. Manual testing is acceptable for wallet approval flows.

#### 7. Prepare final demo script

Add a `docs/demo-script.md` file.

The demo script should include:

```text
1. Start Docker Compose.
2. Open app in Web3 Test browser profile.
3. Connect MetaMask.
4. Show wallet address and network.
5. Show current counter value.
6. Click Increment.
7. Approve transaction in MetaMask.
8. Show pending status.
9. Wait for confirmation.
10. Show updated counter.
11. Open transaction in explorer for testnet mode.
```

#### 8. Prepare AI coding agent prompts

Add `docs/ai-prompts.md` with copy-paste prompts for Codex, Claude Code, or Cursor.

Suggested prompts:

```text
Implement Stage 1 of the Web3 Counter dApp according to PROJECT_PLAN.md. Use React, TypeScript, Vite, wagmi, viem, Docker Compose, and Anvil. Keep the code modular and place blockchain-specific code under src/blockchain.
```

```text
Implement the wallet connection UI. Use wagmi hooks. Support connect, disconnect, account display, balance display, wrong network detection, and switching to Anvil Local.
```

```text
Implement the CounterCard component. It should read the count value from the deployed Counter contract and allow the user to send an increment transaction. Show transaction lifecycle states and refresh the count after confirmation.
```

```text
Add Sepolia testnet support. Add explorer links for contracts and transactions. Keep local Anvil mode working.
```

```text
Review the codebase for security mistakes. Ensure no private keys are exposed through VITE variables or committed files. Check error handling for wallet rejection, wrong network, missing contract address, and insufficient funds.
```

### Stage 3 Acceptance Criteria

Stage 3 is complete when:

- the app is easy to run locally,
- the app has a clear README,
- the code is modular and readable,
- the demo flow is documented,
- the difference between local Anvil and public testnet is documented,
- the project can be used as interview preparation material,
- an AI coding agent can continue development from the documentation without additional context.

---

## 12. Recommended npm Scripts

Add scripts similar to:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "test": "vitest",
    "contract:deploy:local": "tsx scripts/deploy-local.ts",
    "contract:deploy:testnet": "tsx scripts/deploy-testnet.ts"
  }
}
```

If using Foundry directly, add equivalent commands for compiling and deploying contracts.

---

## 13. Security Rules

Follow these rules strictly:

- Never use a real wallet.
- Never import a real seed phrase into the test browser profile.
- Never commit private keys.
- Never put private keys into `VITE_` variables.
- Never use mainnet for this learning project.
- Treat Anvil private keys as public and local-only.
- Use a dedicated MetaMask profile.
- Use only testnet funds.

---

## 14. Definition of Done

The project is done when all of the following are true:

- Docker Compose starts the app and local Anvil chain.
- A dedicated browser profile with MetaMask can connect to the app.
- MetaMask can connect to Anvil Local.
- A Counter contract is deployed locally.
- The app can read the counter value.
- The app can increment the counter through MetaMask approval.
- The app shows transaction lifecycle states.
- The app updates the counter after confirmation.
- The app can optionally run against Sepolia or Base Sepolia.
- Public testnet transactions can be opened in a block explorer.
- README explains the architecture and Web3 concepts.
- No real wallet, real funds, or committed secrets are used.

---

## 15. Suggested Implementation Order for AI Coding Agents

Use this order when working with Codex, Claude Code, or Cursor:

1. Create the Vite React TypeScript app.
2. Add Docker Compose with app and Anvil services.
3. Add Counter smart contract.
4. Add local deployment script.
5. Add wagmi and viem configuration.
6. Add MetaMask wallet connection UI.
7. Add network guard.
8. Add contract address config.
9. Add counter read logic.
10. Add increment transaction logic.
11. Add transaction receipt tracking.
12. Add error handling.
13. Add local manual test checklist.
14. Add public testnet config.
15. Add explorer links.
16. Add README and demo script.
17. Refactor and polish UI.
18. Review security and environment variables.

---

## 16. Important Concept Clarification

For the basic Counter contract, the user does not perform an ERC-20 token approval.

The user approves a transaction in MetaMask. This means the user agrees to sign and broadcast a transaction that calls `increment()` and pays gas.

This is different from ERC-20 approval:

```text
MetaMask transaction confirmation:
- confirms and signs a specific transaction,
- required for Counter.increment(),
- pays gas,
- does not grant token spending permission.

ERC-20 approve():
- grants another address permission to spend tokens,
- commonly used by DEXs and marketplaces,
- not required for this Counter app.
```

This distinction should be mentioned in README and interview notes.

---

## 17. Final Expected Result

The final app should be a compact but complete Web3 learning project.

It should clearly demonstrate:

```text
connect wallet
  -> verify network
  -> read contract state
  -> send transaction
  -> approve in MetaMask
  -> wait for receipt
  -> refresh on-chain state
  -> inspect transaction on explorer
```

This is enough to build practical confidence before a technical interview involving viem, wagmi, MetaMask, RPC, smart contracts, and transaction lifecycle.
