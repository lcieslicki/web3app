# Manual QA Checklist

1. Start Docker with `npm run docker:up`.
2. Deploy the Counter contract inside Docker with `docker compose exec -e ANVIL_PRIVATE_KEY app npm run contract:deploy:local`.
3. Open `http://localhost:5173` in the test browser profile.
4. Connect MetaMask.
5. Confirm the app shows Anvil Local chain ID `31337`.
6. Confirm the wallet balance appears.
7. Confirm the counter value appears.
8. Click `Increment counter`.
9. Confirm the transaction in MetaMask.
10. Confirm the transaction lifecycle reaches `confirmed`.
11. Confirm the counter value increases.
12. Reject a transaction and confirm a readable rejection message appears.
13. Switch to a wrong network and confirm writes are disabled.
