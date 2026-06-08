# Tasks: Chain Counter Stage 1

- [X] Project scaffold: create Vite React TypeScript app configuration and package scripts.
- [X] Docker Compose and Anvil setup: add Dockerfile and app/anvil services.
- [X] Smart contract and local deployment script: add `Counter.sol` and deployment JSON writer.
- [X] wagmi/viem configuration: define Anvil chain, connector, transport, ABI, and contract metadata.
- [X] Wallet connection UI: implement disconnected and connected wallet card states.
- [X] Network guard: block writes on non-Anvil networks and expose switch action.
- [X] Counter read/write integration: use `count()` and `increment()` via wagmi hooks.
- [X] Transaction lifecycle UI: show idle, waiting, submitted, confirming, confirmed, failed, and rejected states.
- [X] Contract info and learning notes: show address, ABI status, functions, local explorer behavior, and learning notes.
- [X] Error handling: map common wallet/RPC errors to readable messages.
- [X] Tests and build validation: add Vitest coverage for helpers and run quality gates.
- [X] README/manual QA: document Docker, Anvil, MetaMask profile, deployment, local testing, and concepts.

## Checkpoints

- [ ] Docker starts successfully: blocked until the local Docker daemon is running.
- [ ] Contract deploys successfully inside Docker: requires running Anvil and a local Anvil private key in `ANVIL_PRIVATE_KEY`.
- [X] Frontend reads deployment address gracefully, including the missing-address state.
- [ ] MetaMask can connect manually: requires user browser profile setup.
- [ ] Increment transaction confirms locally: requires deployed contract and MetaMask manual confirmation.
- [X] Build, lint, typecheck, and tests pass.
