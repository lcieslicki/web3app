# Chain Counter Constitution

## Core Principles

### I. Spec-First Development
Specification, plan, tasks, and project documentation are source-of-truth artifacts. Implementation must stay inside the documented Chain Counter scope.

### II. Docker-First Local Development
The React app and Anvil local blockchain run through Docker Compose. The browser and MetaMask are not containerized and must be tested manually in a separate browser profile.

### III. Web3 Safety
Real wallets, real seed phrases, mainnet transactions, committed private keys, RPC secrets, and `.env.local` files are forbidden. Local Anvil accounts are deterministic disposable development accounts only.

### IV. Minimal dApp Scope
The MVP demonstrates wallet connection, network validation, contract reads, contract writes, transaction confirmation, and transaction receipt display. It must not introduce a backend, database, auth, NFT, payment, token, or ERC-20 approval flow.

### V. Type Safety And Maintainability
TypeScript runs in strict mode. Blockchain configuration, ABI, chain definitions, contract deployments, and explorer helpers remain isolated from UI components.

### VI. User Experience
The UI must clearly explain disconnected, ready, wrong network, pending, confirmed, rejected, and failed states. Disabled actions must explain why they are disabled.

### VII. Testing And Validation
Helper logic must have unit tests. Required quality gates are typecheck, lint, test when present, production build, and Docker Compose startup when Docker is available.

## Governance

This constitution supersedes ad hoc implementation choices. Any scope expansion, including public testnet support, backend services, token approvals, or automated MetaMask testing, requires an explicit plan update.

**Version**: 1.0.0 | **Ratified**: 2026-06-08 | **Last Amended**: 2026-06-08
