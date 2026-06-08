import { createConfig, http } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { anvilLocal } from '../../blockchain/chains';

export const wagmiConfig = createConfig({
  chains: [anvilLocal],
  connectors: [
    injected({
      target: 'metaMask'
    })
  ],
  transports: {
    [anvilLocal.id]: http(anvilLocal.rpcUrls.default.http[0])
  }
});
