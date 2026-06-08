# Local Development

Start the Docker environment:

```bash
docker compose up --build
```

Services:

- React app: `http://localhost:5173`
- Anvil RPC: `http://localhost:8545`

The Anvil container is built locally from `Dockerfile.anvil` using the official Foundry installer, so Docker Compose does not need to pull `ghcr.io/foundry-rs/foundry`.

Deploy the Counter contract after Anvil starts:

```bash
ANVIL_PRIVATE_KEY=0xLOCAL_ANVIL_PRIVATE_KEY \
docker compose exec -e ANVIL_PRIVATE_KEY app npm run contract:deploy:local
```

The deployment updates `src/blockchain/deployments/local.json`. Restart or refresh the Vite app if it was already open.

The deployment script uses `http://anvil:8545` automatically inside Docker. The browser-facing MetaMask RPC remains `http://localhost:8545`.

Local Anvil pre-funds development accounts with test ETH, so faucet coins are not required.
