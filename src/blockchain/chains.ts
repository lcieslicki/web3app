import { defineChain } from 'viem';

export const anvilLocal = defineChain({
  id: 31337,
  name: 'Anvil Local',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH'
  },
  rpcUrls: {
    default: {
      http: ['http://localhost:8545']
    }
  }
});

export const expectedChainId = anvilLocal.id;
