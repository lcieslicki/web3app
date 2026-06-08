# Transaction Lifecycle

Chain Counter displays these states:

- `idle`: no transaction is active.
- `preparing`: the app is preparing the contract call.
- `waiting_for_wallet`: MetaMask is waiting for user confirmation.
- `submitted`: the wallet returned a transaction hash.
- `confirming`: the app is waiting for a transaction receipt.
- `confirmed`: the transaction was mined and the app refreshed `count()`.
- `failed`: the RPC or chain reported a failure.
- `rejected`: the user rejected the transaction in MetaMask.

Read calls and write transactions differ:

- `count()` reads state and does not require gas.
- `increment()` writes state, requires wallet confirmation, and spends local test ETH for gas.

MetaMask confirmation approves sending the transaction. It is different from ERC-20 `approve()`, which grants token allowance to another address. Chain Counter does not include an ERC-20 approval flow.
