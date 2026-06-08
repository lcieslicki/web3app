# MetaMask Local Profile

Use a separate browser profile for Chain Counter testing.

1. Create a new Chrome, Brave, or Chromium profile named `Web3 Test`.
2. Install MetaMask only in that profile.
3. Use a test-only wallet. Never import a real wallet.
4. Add the Anvil Local network:
   - RPC URL: `http://localhost:8545`
   - Chain ID: `31337`
   - Currency symbol: `ETH`
5. Import one local Anvil account using a private key printed by Anvil logs.

Local Anvil keys are development credentials. Treat them as disposable and never store them in source files.
