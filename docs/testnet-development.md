# Testnet Development

Stage 1 is local Anvil only. Public testnet support is intentionally left out of the runtime path to keep the learning flow deterministic.

When a public testnet is added later, it will require:

- A deployed Counter contract on the selected testnet.
- Test ETH from a faucet for gas.
- A public RPC endpoint or wallet-provided RPC.
- Explorer links, for example Etherscan on Sepolia.

Unlike Anvil, public testnets are shared networks. Transactions are visible to others and require faucet-funded test ETH.
