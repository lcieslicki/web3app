# Chain Counter — Spec Kit Command Plan for Codex Co-work Mode

This document contains a ready-to-use Spec Kit workflow for building **Chain Counter**, a small React + TypeScript Web3 learning dApp.

The project should be implemented with:

- React + TypeScript + Vite
- wagmi + viem
- Docker Compose
- Anvil local blockchain
- MetaMask in a separate browser profile
- Optional public testnet mode, e.g. Sepolia
- Professional developer-dashboard UI based on the Claude Design output

The goal is to provide a precise sequence of commands and prompts that can be pasted into **Codex App in co-work mode with an orchestrator agent**, Claude Code, Cursor, or another Spec Kit-compatible coding agent.

---

## 0. Important operating rules for the coding agent

Before starting implementation, the agent must follow these rules:

1. Do not implement features before the relevant `/speckit.*` artifact exists.
2. Treat Spec Kit Markdown artifacts as the source of truth.
3. Keep implementation small and focused. This is a learning/demo dApp, not a production DeFi app.
4. Use Docker for the app and local blockchain.
5. Do not run MetaMask inside Docker.
6. MetaMask must be tested manually in a separate browser profile.
7. Never use or generate real wallet seed phrases.
8. Never ask the user to use their real wallet.
9. Never commit private keys, seed phrases, RPC provider secrets, or `.env.local`.
10. For local Anvil, use only deterministic local development accounts.
11. The app must clearly expose the transaction lifecycle in the UI.
12. Every blockchain write action must have explicit loading, pending, confirmed, failed, and rejected states.
13. Prefer simple, readable code over unnecessary abstractions.
14. All code comments should be written in English.
15. The app should be easy to demonstrate during a technical interview.

---

## 1. Spec Kit command naming

Most Spec Kit integrations use slash commands:

```text
/speckit.constitution
/speckit.specify
/speckit.clarify
/speckit.checklist
/speckit.plan
/speckit.tasks
/speckit.analyze
/speckit.implement
```

Some Codex setups in skills mode may expose commands as:

```text
$speckit-constitution
$speckit-specify
$speckit-clarify
$speckit-checklist
$speckit-plan
$speckit-tasks
$speckit-analyze
$speckit-implement
```

Use the command variant available in your environment. The prompts below are written with `/speckit.*`. If your Codex app exposes `$speckit-*`, replace the command name only and keep the prompt body unchanged.

---

## 2. Project initialization

Run this in the terminal before starting the agent workflow.

### Option A — initialize a new project directory

```bash
uvx --from git+https://github.com/github/spec-kit.git specify init chain-counter
cd chain-counter
```

### Option B — initialize in the current directory

```bash
uvx --from git+https://github.com/github/spec-kit.git specify init .
```

### Optional: inspect integrations

```bash
uvx --from git+https://github.com/github/spec-kit.git specify integration list
```

---

# Stage 1 — Local Docker dApp with Anvil and MetaMask test profile

## Stage objective

Build the first working version of the app:

- React + TypeScript + Vite frontend
- Docker Compose development environment
- Anvil local blockchain in Docker
- Counter smart contract
- Local contract deployment script
- wagmi + viem wallet integration
- MetaMask manual testing through a separate browser profile
- Basic but polished UI
- Full local transaction lifecycle

This stage must not require public testnet coins.

---

## 3. Constitution command

```text
/speckit.constitution Create project principles for Chain Counter, a small Web3 learning dApp.

Core principles:

1. Spec-first development
- Treat specification, plan, and tasks as source-of-truth artifacts.
- Do not implement undocumented features.

2. Docker-first local development
- The React app and local blockchain must run through Docker Compose.
- The browser and MetaMask must not run in Docker.
- Manual wallet testing must use a separate browser profile with a test-only MetaMask wallet.

3. Web3 safety
- Never use real wallets, real seed phrases, or mainnet transactions.
- Never commit private keys, seed phrases, RPC secrets, or generated local wallet credentials.
- Clearly separate local Anvil mode from public testnet mode.
- Public RPC keys must be treated as public frontend configuration unless protected by provider-side restrictions.

4. Minimal dApp scope
- The app demonstrates wallet connection, network validation, contract reads, contract writes, transaction confirmation, and explorer links.
- Do not introduce backend services, databases, authentication, indexing, or token approvals in the MVP.
- Keep the project understandable for interview demonstration.

5. Type safety and maintainability
- Use TypeScript strictly.
- Keep blockchain configuration isolated from UI components.
- Store ABI, chain definitions, contract addresses, and explorer helpers in dedicated modules.
- Avoid duplicated magic values such as chain IDs and contract addresses.

6. User experience
- The UI must explain the transaction lifecycle clearly.
- Disabled actions must explain why they are disabled.
- Human-readable errors must be shown for user rejection, wrong network, missing wallet, insufficient funds, and failed transactions.
- Address and hash values must be shortened in the UI but copyable.

7. Testing and validation
- Provide deterministic local testing with Anvil.
- Include unit tests for pure helpers and state mapping.
- Include at least one smoke/integration path that validates the app can start in Docker.
- Manual MetaMask test steps must be documented in README.

8. Code quality
- Use simple, explicit components.
- Prefer readable code over unnecessary abstractions.
- All code comments must be in English.
- Keep dependencies minimal and justified.
```

Expected output:

```text
.specify/memory/constitution.md
```

Checkpoint:

- Confirm the constitution mentions Docker-first local development.
- Confirm it explicitly says MetaMask is tested in a separate browser profile.
- Confirm it forbids real wallets and real seed phrases.

---

## 4. Specify command — Stage 1 MVP

```text
/speckit.specify Build Chain Counter, a minimal React dApp that teaches and demonstrates the basic blockchain transaction lifecycle.

The application must allow a user to connect a test MetaMask wallet, verify that the wallet is on the correct network, read the current counter value from a Counter smart contract, send an increment transaction, approve the transaction in MetaMask, wait for block confirmation, refresh the counter value, and display transaction status.

The initial implementation must target local development only.

The local environment must use Docker Compose:
- one service for the React + Vite app
- one service for an Anvil local blockchain
- optional helper scripts for contract deployment

The browser must not be containerized. The user will test MetaMask manually in a separate Chrome, Brave, or Chromium browser profile. The README must include instructions for creating a separate browser profile, installing MetaMask, adding the local Anvil network, and importing a local Anvil test account.

The app must include the following user-facing areas:

1. Header
- App name: Chain Counter
- Subtitle explaining that this is a minimal React dApp for learning wallet connections, RPC calls, and on-chain transactions
- Environment badge, initially Local Anvil

2. Wallet Card
- Disconnected state with Connect MetaMask button
- Connected state with shortened wallet address, network name, chain ID, and native token balance
- Copy button for wallet address
- Disconnect action if supported by connector

3. Network Guard
- Detect wrong network
- Show expected chain and actual chain
- Disable contract write actions when network is wrong
- Provide a Switch network action if supported

4. Counter Card
- Show current on-chain counter value
- Read the value from the smart contract
- Provide Refresh action
- Provide Increment counter action
- Disable increment when wallet is disconnected, network is wrong, contract address is missing, or a transaction is already pending

5. Transaction Lifecycle Card
- Show these steps:
  1. Prepare transaction
  2. Confirm in MetaMask
  3. Submit to RPC
  4. Pending in mempool
  5. Confirmed in block
  6. Refresh contract state
- Each step must support idle, active, completed, and failed states

6. Last Transaction Card
- Show latest transaction hash
- Show pending, confirmed, failed, or rejected status
- Show block number when available
- Show gas used when available
- In local Anvil mode, explorer link may be disabled with a clear message

7. Contract Info Card
- Show contract name: Counter
- Show contract address
- Show network: Anvil Local
- Show read function: count()
- Show write function: increment()
- Show ABI loaded status
- Copy button for contract address

8. Learning Notes Card
- Explain:
  - Read calls do not require gas
  - Write calls require wallet confirmation and gas
  - The counter value changes only after confirmation
  - Blockchain history is immutable

The app must include the following technical behavior:

- Use wagmi and viem for wallet, RPC, contract read, contract write, and transaction receipt handling.
- Use injected wallet connector for MetaMask.
- Use a local Anvil chain definition with chain ID 31337.
- Use an Anvil RPC URL available to the browser as http://localhost:8545.
- Use a Docker Compose setup where Anvil listens on port 8545 and Vite listens on port 5173.
- Include a Counter smart contract with at minimum:
  - public count value
  - increment() external function
  - CounterIncremented event
- Include a deploy script that deploys the contract to Anvil and writes the deployment address to a frontend-readable deployment file.
- The frontend must not hardcode contract addresses directly inside UI components.
- The app must have clear error handling for:
  - wallet not installed
  - user rejected connection
  - user rejected transaction
  - wrong network
  - insufficient local ETH for gas
  - missing contract address
  - failed transaction
  - RPC unavailable
- Include README instructions for local Docker start, contract deployment, MetaMask setup, and manual testing.

The design should follow a professional dark-mode developer dashboard style inspired by GitHub, Vercel, Linear, and modern Web3 tooling. It must not look like a crypto casino, NFT marketplace, or game.

Success criteria:
- The app starts with Docker Compose.
- Anvil starts locally on port 8545.
- The contract can be deployed locally.
- The user can connect MetaMask from a separate browser profile.
- The user can add/select the Anvil Local network.
- The user can read the counter value.
- The user can increment the counter.
- The app shows pending and confirmed transaction states.
- The counter updates after confirmation.
- README contains complete manual test instructions.
```

Checkpoint:

- Review the generated specification.
- It must include separate browser profile + MetaMask requirement.
- It must include Docker + Anvil local mode.
- It must not add backend, database, login, token approval, NFT, or payments.

---

## 5. Clarify command — Stage 1

```text
/speckit.clarify Focus on ambiguity reduction for local Docker Web3 development.

Please clarify and lock down these decisions:

1. The MVP supports local Anvil only. Public testnet support is planned for Stage 2, not Stage 1.
2. The browser and MetaMask are not containerized.
3. The user tests MetaMask manually in a separate browser profile.
4. The app uses the injected MetaMask connector through wagmi.
5. The Anvil local chain ID is 31337.
6. The browser-facing local RPC URL is http://localhost:8545.
7. The Vite dev server runs on http://localhost:5173.
8. The Counter contract must be deployed by a script, not manually copied from logs.
9. The deployment output must be written to a frontend-readable file such as src/blockchain/deployments/local.json.
10. The frontend must handle missing deployment files gracefully.
11. Contract reads are allowed without wallet connection only if the RPC and contract address are configured.
12. Contract writes require wallet connection and correct network.
13. No ERC-20 approve flow is required in Stage 1.
14. No backend, database, user account system, or event indexer is required.
15. The UI must include explicit status and error messages for all wallet and transaction states.

Ask questions only if there is still a blocking ambiguity. Otherwise update the specification with these decisions.
```

---

## 6. Checklist command — Stage 1

```text
/speckit.checklist
```

Then:

```text
Review the generated checklist and update the specification until all critical requirement-quality issues are resolved. Focus especially on testability, clear acceptance criteria, Docker-local reproducibility, and wallet safety.
```

---

## 7. Plan command — Stage 1

```text
/speckit.plan Technical implementation plan for Chain Counter Stage 1.

Use the following technical stack and architecture:

Frontend:
- React
- TypeScript
- Vite
- Tailwind CSS
- wagmi
- viem
- TanStack Query as required by wagmi
- No Redux
- No backend
- No database

Smart contract:
- Solidity Counter contract
- Use a minimal local development toolchain suitable for Docker usage
- Prefer Foundry/Anvil if practical because Anvil is required for the local chain
- Contract features:
  - uint256 public count
  - increment() external
  - event CounterIncremented(address indexed sender, uint256 newValue)

Docker:
- docker-compose.yml with at least:
  - app service based on Node LTS or current stable Node image
  - anvil service based on a Foundry image
- app exposes Vite on port 5173
- anvil exposes RPC on port 8545
- volumes should support local development without reinstalling dependencies on every start if practical

Blockchain configuration:
- Define a local Anvil chain in code:
  - name: Anvil Local
  - chain ID: 31337
  - native token: ETH
  - RPC URL: http://localhost:8545
- Keep chain config in src/blockchain/chains.ts
- Keep contract ABI in src/blockchain/counterAbi.ts
- Keep contract addresses/deployments in src/blockchain/deployments/local.json
- Keep contract metadata/helper accessors in src/blockchain/contracts.ts
- Keep explorer helpers in src/shared/explorer.ts

UI architecture:
- Use implementation-friendly components:
  - AppHeader
  - EnvironmentBadge
  - WalletCard
  - NetworkGuard
  - CounterCard
  - TransactionStepper
  - TransactionStatusCard
  - ContractInfoCard
  - LearningNotesCard
  - PrimaryButton
  - SecondaryButton
  - StatusBadge
  - ErrorAlert
  - SuccessAlert
  - LoadingSkeleton
- Keep blockchain interaction hooks separate from visual components where useful.
- Suggested feature folders:
  - src/features/wallet
  - src/features/counter
  - src/blockchain
  - src/shared
  - src/app/providers

State and transaction lifecycle:
- Track transaction lifecycle states:
  - idle
  - preparing
  - waiting_for_wallet
  - submitted
  - confirming
  - confirmed
  - failed
  - rejected
- Map wagmi/viem errors into human-readable UI messages.
- On transaction confirmation, refetch the counter value.
- Disable duplicate transaction submissions while pending.

Testing:
- Add unit tests for:
  - address/hash formatting helpers
  - explorer URL behavior in local mode
  - transaction state-to-stepper mapping
  - error mapping helper
- Add a smoke validation command that confirms the project builds.
- Do not attempt to automate MetaMask in Stage 1.
- Provide manual QA steps in README.

README:
- Explain the project goal.
- Explain local Docker setup.
- Explain how to start Docker Compose.
- Explain how to deploy the Counter contract locally.
- Explain how to create a separate browser profile.
- Explain how to install MetaMask in that profile.
- Explain how to add Anvil Local to MetaMask:
  - RPC URL: http://localhost:8545
  - chain ID: 31337
  - currency symbol: ETH
- Explain how to import an Anvil local test account.
- Explain the manual test flow.
- Explain common errors and fixes.

Commands to provide:
- npm scripts for dev, build, test, lint if linting is configured
- contract deployment script
- Docker Compose commands
- reset-local-chain command if practical

Constraints:
- Do not introduce Next.js.
- Do not introduce a backend.
- Do not use real wallets.
- Do not hardcode private keys in source files.
- Do not add ERC-20 approval flow in Stage 1.
- Do not add public testnet support in Stage 1 except leaving architecture ready for it.
```

---

## 8. Analyze plan before tasks — Stage 1

```text
/speckit.analyze
```

Then:

```text
Audit the generated spec, plan, and supporting artifacts before task generation. Look for contradictions, missing dependencies, unclear file paths, over-engineered features, and anything that would block a coding agent from implementing this in a deterministic order. If issues exist, update the relevant artifacts before task generation.
```

---

## 9. Tasks command — Stage 1

```text
/speckit.tasks
```

Then:

```text
Review tasks.md and make it implementation-ready for a co-working coding agent.

Ensure tasks are grouped into these implementation phases:

1. Project scaffold
2. Docker Compose and Anvil setup
3. Smart contract and local deployment script
4. wagmi/viem configuration
5. Wallet connection UI
6. Network guard
7. Counter read/write integration
8. Transaction lifecycle UI
9. Contract info and learning notes
10. Error handling
11. Tests and build validation
12. README/manual QA

Each task must include concrete file paths where possible.

Mark parallelizable tasks with [P] only when they do not touch the same files and do not depend on each other.

Add checkpoints after major phases:
- Docker starts successfully
- Contract deploys successfully
- Frontend reads deployment address
- MetaMask can connect manually
- Increment transaction confirms locally
- Build and tests pass
```

---

## 10. Implement command — Stage 1

```text
/speckit.implement
```

Use this orchestrator prompt immediately after starting implementation if the agent supports co-work/orchestration:

```text
Run the implementation in co-work mode with an orchestrator approach.

Please coordinate the work as follows:

1. First inspect the repository structure and the current Spec Kit artifacts.
2. Build incrementally according to tasks.md.
3. Do not skip checkpoints.
4. After each checkpoint, run the relevant validation commands.
5. If a task fails, fix the root cause before moving to the next phase.
6. Keep Docker, Anvil, and MetaMask manual testing requirements aligned with the spec.
7. Do not add unplanned backend, database, NFT, token approval, authentication, or mainnet support.
8. Keep changes small and reviewable.
9. Update README when implementation details differ from the initial plan.
10. At the end, provide:
   - list of implemented features
   - commands to run the app
   - commands to deploy the contract locally
   - manual MetaMask test checklist
   - known limitations
```

Recommended validation commands after implementation:

```bash
docker compose up -d
docker compose ps
curl -s http://localhost:8545
npm run build
npm test
```

If the app runs only inside Docker, use containerized commands:

```bash
docker compose exec app npm run build
docker compose exec app npm test
```

Manual QA checklist:

```text
1. Open separate browser profile.
2. Install MetaMask.
3. Create/import a test-only wallet.
4. Add Anvil Local:
   - RPC URL: http://localhost:8545
   - Chain ID: 31337
   - Symbol: ETH
5. Import an Anvil local private key.
6. Open http://localhost:5173.
7. Connect MetaMask.
8. Confirm wallet card shows address, chain ID, and balance.
9. Confirm counter value is visible.
10. Click Increment counter.
11. Confirm transaction in MetaMask.
12. Confirm UI shows pending state.
13. Confirm UI shows confirmed state.
14. Confirm counter value increases.
15. Test transaction rejection by clicking Increment and rejecting in MetaMask.
16. Confirm human-readable rejection error appears.
17. Switch to wrong network.
18. Confirm Network Guard blocks writes.
```

---

# Stage 2 — Public testnet mode

## Stage objective

Add optional public testnet support after local mode is stable.

Recommended target: Sepolia.

This stage requires testnet ETH from a faucet.

The app should support:

- Local Anvil mode
- Sepolia mode
- Contract deployment to Sepolia
- Explorer links on public testnet
- Clear documentation about testnet ETH
- Safe separation between local and public configuration

---

## 11. Specify command — Stage 2 testnet support

```text
/speckit.specify Extend Chain Counter with optional public testnet support.

The app already supports local Anvil mode. Add support for a public Ethereum-compatible testnet, preferably Sepolia.

The user must be able to configure the app to run in either:
- Local Anvil mode
- Sepolia testnet mode

In Sepolia mode:
- The app must connect through a configured Sepolia RPC URL.
- The app must use a Sepolia deployment address for the Counter contract.
- The app must show the current chain as Sepolia.
- The app must validate that MetaMask is connected to Sepolia.
- The app must show Etherscan/Sepolia explorer links for contract and transaction hashes.
- The app must explain that testnet ETH is required for gas.
- The app must provide README instructions for obtaining testnet ETH from a faucet.
- The app must not use mainnet.
- The app must not use real funds.
- The app must not store RPC secrets in committed files.

Add deployment support for Sepolia:
- The deploy script should support local Anvil and Sepolia.
- Local deployment writes to local deployment config.
- Sepolia deployment writes to Sepolia deployment config.
- The user must be able to select deployment target through an explicit command or environment variable.

Update the UI:
- Environment badge shows Local Anvil or Sepolia Testnet.
- Explorer links are disabled in local mode but enabled in Sepolia mode.
- Learning notes mention that public testnets require testnet ETH for gas.
- Wrong network guard shows expected and actual chain.

Success criteria:
- Local Anvil mode continues to work.
- Sepolia mode can read a deployed Counter contract.
- Sepolia mode can send increment transactions after MetaMask approval.
- The transaction hash opens in the Sepolia explorer.
- README documents faucet, deployment, environment variables, and safety warnings.
```

---

## 12. Clarify command — Stage 2

```text
/speckit.clarify Clarify public testnet scope.

Lock these decisions:

1. Sepolia is the only public testnet required in this stage.
2. Mainnet must not be supported.
3. The UI must make the selected environment obvious.
4. Sepolia RPC URL is configured through environment variables.
5. Any RPC key exposed through VITE_ variables is considered public frontend configuration and must be restricted at the provider level where possible.
6. The app must support separate deployment files:
   - src/blockchain/deployments/local.json
   - src/blockchain/deployments/sepolia.json
7. Explorer links are enabled only for chains with configured explorers.
8. The README must include a short section explaining why testnet ETH is needed.
9. No ERC-20 token approval flow is introduced in Stage 2.
10. The Counter contract remains the same unless a change is strictly required.
```

---

## 13. Checklist command — Stage 2

```text
/speckit.checklist
```

Then:

```text
Resolve checklist issues with focus on environment separation, safety, testnet ETH documentation, explorer behavior, and backwards compatibility with local Anvil mode.
```

---

## 14. Plan command — Stage 2

```text
/speckit.plan Technical implementation plan for adding Sepolia testnet support to Chain Counter.

Current project:
- React + TypeScript + Vite
- wagmi + viem
- Docker Compose
- Anvil local mode
- Counter contract
- Local deployment support

Add:
- Sepolia chain support via wagmi/viem
- Environment-aware configuration
- Sepolia deployment file
- Sepolia deploy command
- Explorer URL helpers
- UI environment badge improvements
- README instructions for faucet and Sepolia setup

Required files to review/update:
- docker-compose.yml
- .env.example
- package.json scripts
- src/blockchain/chains.ts
- src/blockchain/contracts.ts
- src/blockchain/deployments/local.json
- src/blockchain/deployments/sepolia.example.json or generated sepolia.json
- src/shared/explorer.ts
- src/features/wallet/NetworkGuard.tsx
- src/features/counter/TransactionStatusCard.tsx
- src/features/counter/ContractInfoCard.tsx
- README.md
- deployment scripts

Environment variables:
- VITE_CHAIN_MODE=local or sepolia
- VITE_LOCAL_RPC_URL=http://localhost:8545
- VITE_SEPOLIA_RPC_URL=<provider-url>
- VITE_COUNTER_CONTRACT_ADDRESS may be supported but deployment files are preferred
- Private deployment key for Sepolia must never be exposed to the frontend and must never be committed

Testing:
- Local mode must still pass all existing tests.
- Add tests for explorer URL generation.
- Add tests for environment-specific contract config.
- Do not require live Sepolia network in automated tests.
- Manual QA for Sepolia must be documented.

Constraints:
- No mainnet.
- No backend.
- No token approval.
- No indexer.
- No real funds.
```

---

## 15. Analyze, tasks, implement — Stage 2

```text
/speckit.analyze
```

Then:

```text
Review the Stage 2 artifacts for contradictions with Stage 1. Ensure local Anvil support remains the default and Sepolia is optional. Ensure no secrets are committed and no automated tests require live Sepolia.
```

Then:

```text
/speckit.tasks
```

Then:

```text
Refine tasks.md for Stage 2.

Group tasks into:

1. Environment config
2. Sepolia chain and deployment config
3. Sepolia deploy script
4. Explorer links
5. UI updates
6. README updates
7. Tests
8. Manual Sepolia QA

Each task must preserve local Anvil behavior.
```

Then:

```text
/speckit.implement
```

Co-work orchestrator prompt:

```text
Implement Stage 2 incrementally. Preserve all Stage 1 functionality. Do not break local Anvil. Do not add mainnet. Do not commit secrets. After implementation, validate local mode automatically and provide manual Sepolia validation steps.
```

Manual Sepolia QA:

```text
1. Create or use a test-only MetaMask account.
2. Add/select Sepolia in MetaMask.
3. Obtain testnet ETH from a faucet.
4. Configure Sepolia RPC URL.
5. Deploy Counter to Sepolia.
6. Start the app in Sepolia mode.
7. Connect MetaMask.
8. Confirm Network Guard accepts Sepolia.
9. Read counter value.
10. Increment counter.
11. Confirm transaction in MetaMask.
12. Wait for confirmation.
13. Open transaction hash in Sepolia explorer.
14. Confirm counter value increased.
```

---

# Stage 3 — Polish, documentation, interview readiness, and quality hardening

## Stage objective

Turn the project into a polished demo suitable for a technical interview.

This stage focuses on:

- UI refinement based on Claude Design
- README quality
- interview explanation notes
- error handling hardening
- tests
- final cleanup
- optional demo script
- optional screenshots placeholders

No major new product functionality should be added.

---

## 16. Specify command — Stage 3 polish

```text
/speckit.specify Polish Chain Counter into a professional interview-ready Web3 demo.

The app already supports local Anvil mode and optional Sepolia mode. Now improve quality, documentation, UI consistency, and demo readiness.

The final app must be easy to present during a technical interview and must clearly demonstrate:

- wallet connection
- MetaMask approval flow
- RPC reads
- smart contract writes
- gas fees
- transaction lifecycle
- local chain versus public testnet
- immutable blockchain history
- viem versus wagmi roles

UI polish:
- Apply the final Claude Design direction as closely as practical.
- Keep a professional dark-mode developer dashboard style.
- Improve spacing, typography, cards, badges, alerts, button states, and responsive behavior.
- Make mobile layout usable.
- Ensure long addresses and hashes do not break layout.
- Add copy-to-clipboard UX for address and transaction hash.
- Add clear empty states and loading skeletons.

Documentation:
- README must contain:
  - project overview
  - architecture overview
  - tech stack
  - local Docker setup
  - local MetaMask profile setup
  - local contract deployment
  - Sepolia setup if Stage 2 exists
  - common errors and fixes
  - transaction lifecycle explanation
  - read vs write explanation
  - viem vs wagmi explanation
  - demo script for interviews
  - security notes
  - known limitations

Quality:
- Add or improve tests for helpers and transaction-state mapping.
- Add lint/build/test commands if missing.
- Ensure Docker workflow is documented and reproducible.
- Remove dead code and unused dependencies.
- Ensure .env.example is complete.
- Ensure .gitignore covers generated secrets and local environment files.

Success criteria:
- A new developer can run the local demo from README.
- The user can demo the full local transaction flow.
- The user can explain the project from README notes.
- Build passes.
- Tests pass.
- UI is polished and responsive.
```

---

## 17. Clarify command — Stage 3

```text
/speckit.clarify Clarify final polish scope.

Lock these decisions:

1. Stage 3 must not introduce backend, database, indexer, NFT, ERC-20 approval, authentication, or mainnet.
2. UI improvements should follow the Claude Design prompt and generated design, but implementation should stay pragmatic.
3. If a design element is expensive to implement, prefer simpler UI that preserves clarity.
4. README quality is as important as UI quality because this is an interview demo.
5. The final project must include a short interview demo script.
6. The app must preserve both local mode and Sepolia mode if Stage 2 was implemented.
7. Automated tests must not depend on MetaMask or live Sepolia.
8. Manual QA checklists must cover MetaMask flows.
```

---

## 18. Checklist command — Stage 3

```text
/speckit.checklist
```

Then:

```text
Resolve checklist issues with focus on interview readiness, documentation completeness, UI consistency, and deterministic local setup.
```

---

## 19. Plan command — Stage 3

```text
/speckit.plan Technical implementation plan for final polish and interview readiness.

Focus areas:

1. UI polish
- Review current components.
- Align components with the Claude Design output:
  - dark mode dashboard
  - professional cards
  - strong counter visual hierarchy
  - clear transaction lifecycle stepper
  - status badges
  - readable error/success alerts
  - mobile one-column layout
- Improve responsiveness and long hash/address handling.
- Add copy buttons where missing.

2. Documentation
- Rewrite README for a new developer.
- Include exact Docker commands.
- Include exact MetaMask profile setup steps.
- Include exact Anvil network settings:
  - RPC URL: http://localhost:8545
  - Chain ID: 31337
  - Symbol: ETH
- Include local contract deployment instructions.
- Include Sepolia instructions if implemented.
- Include common troubleshooting:
  - MetaMask not detected
  - wrong network
  - RPC unavailable
  - missing deployment file
  - user rejected transaction
  - insufficient test ETH
  - contract read fails
- Include interview demo script.

3. Testing and validation
- Ensure helper tests exist.
- Ensure transaction lifecycle mapping tests exist.
- Ensure app builds.
- Ensure Docker workflow is validated.
- Do not automate MetaMask.

4. Cleanup
- Remove dead code.
- Remove unused dependencies.
- Ensure .env.example is accurate.
- Ensure .gitignore is safe.
- Ensure no private keys or secrets are committed.

Deliverables:
- polished UI
- complete README
- demo script
- passing build
- passing tests
- final manual QA checklist
```

---

## 20. Analyze, tasks, implement — Stage 3

```text
/speckit.analyze
```

Then:

```text
Audit Stage 3 artifacts. Check for over-engineering, missing README sections, missing manual QA, missing error states, UI inconsistency, and any accidental expansion beyond the project scope.
```

Then:

```text
/speckit.tasks
```

Then:

```text
Refine Stage 3 tasks.

Group tasks into:

1. UI consistency pass
2. Responsive/mobile pass
3. Error and loading state pass
4. Copy-to-clipboard and hash/address display
5. README rewrite
6. Interview demo script
7. Tests and validation
8. Cleanup

Make sure every task has file paths and clear acceptance criteria.
```

Then:

```text
/speckit.implement
```

Co-work orchestrator prompt:

```text
Implement Stage 3 as a final polish pass. Keep the scope constrained. Do not add new blockchain features. Prioritize demo quality, README clarity, deterministic local setup, and passing validation commands.
```

Final validation:

```bash
docker compose down -v
docker compose up -d
docker compose ps
docker compose logs anvil --tail=80
docker compose logs app --tail=80
docker compose exec app npm run build
docker compose exec app npm test
```

Manual final QA:

```text
Local mode:
1. Start Docker Compose.
2. Deploy Counter to Anvil.
3. Open separate browser profile.
4. Open app at http://localhost:5173.
5. Connect MetaMask.
6. Verify correct network.
7. Read counter.
8. Increment counter.
9. Confirm in MetaMask.
10. Verify pending state.
11. Verify confirmed state.
12. Verify counter refresh.
13. Reject a transaction and verify error state.
14. Switch to wrong network and verify Network Guard.

Sepolia mode, if implemented:
1. Configure Sepolia RPC.
2. Deploy or configure Sepolia contract.
3. Switch app to Sepolia mode.
4. Connect MetaMask on Sepolia.
5. Confirm balance has testnet ETH.
6. Increment counter.
7. Open transaction in explorer.
```

---

# Final handoff checklist

The coding agent should finish by reporting:

```text
Implemented:
- [ ] Local Docker environment
- [ ] Anvil local chain
- [ ] Counter contract
- [ ] Local deployment script
- [ ] React + Vite app
- [ ] wagmi + viem configuration
- [ ] MetaMask connection
- [ ] Network guard
- [ ] Counter read
- [ ] Counter increment transaction
- [ ] Transaction lifecycle UI
- [ ] Transaction status card
- [ ] Contract info card
- [ ] Learning notes
- [ ] Error handling
- [ ] Tests
- [ ] README
- [ ] Manual QA checklist
- [ ] Sepolia mode, if Stage 2 was implemented
- [ ] Interview demo script

Validation:
- [ ] docker compose up works
- [ ] app runs on localhost:5173
- [ ] anvil runs on localhost:8545
- [ ] contract deploy works
- [ ] build passes
- [ ] tests pass
- [ ] manual MetaMask local flow works
- [ ] no secrets committed
```

---

# Suggested interview demo script

```text
This is Chain Counter, a minimal React dApp built to demonstrate the basic Web3 transaction lifecycle.

The app uses wagmi as the React integration layer and viem as the lower-level Ethereum interaction layer. Locally, the app runs in Docker together with an Anvil blockchain. MetaMask runs separately in a dedicated browser profile to avoid using a real wallet.

The app first connects to MetaMask and validates the selected chain. It then reads the current counter value from the Counter smart contract through an RPC call. This read operation does not require gas because it does not modify blockchain state.

When I click Increment counter, the app prepares a contract write transaction. MetaMask asks the user to confirm it. After confirmation, the transaction is sent through the RPC node, becomes pending, and is eventually included in a block. Only after the receipt is confirmed does the app refresh the contract state and show the updated counter value.

This demonstrates the difference between read calls and write transactions, wallet approval, gas fees, RPC communication, transaction receipts, and immutable blockchain history.
```

---

# Notes for the human developer

Recommended practical order:

1. Complete Stage 1 fully.
2. Manually test with MetaMask and local Anvil.
3. Commit.
4. Only then start Stage 2.
5. Commit.
6. Only then start Stage 3.
7. Keep the final project small and explainable.

Do not optimize for feature count. Optimize for being able to explain every piece during a technical interview.
