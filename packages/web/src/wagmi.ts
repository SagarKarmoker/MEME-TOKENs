import { createConfig, http } from 'wagmi';
import { mainnet, sepolia, hardhat } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

const projectId = import.meta.env.VITE_WC_PROJECT_ID || 'your-walletconnect-project-id';

export const config = createConfig({
  chains: [mainnet, sepolia, hardhat],
  connectors: [
    injected(),
    walletConnect({
      projectId,
      metadata: {
        name: 'DogeMoon Token',
        description: 'ERC20 Meme Coin Interface',
        url: 'https://dogemoon.io',
        icons: ['https://dogemoon.io/logo.png'],
      },
    }),
  ],
  transports: {
    [mainnet.id]: http(import.meta.env.VITE_ALCHEMY_API_KEY 
      ? `https://eth-mainnet.g.alchemy.com/v2/${import.meta.env.VITE_ALCHEMY_API_KEY}` 
      : undefined),
    [sepolia.id]: http(import.meta.env.VITE_ALCHEMY_API_KEY 
      ? `https://eth-sepolia.g.alchemy.com/v2/${import.meta.env.VITE_ALCHEMY_API_KEY}` 
      : undefined),
    [hardhat.id]: http('http://localhost:8545'),
  },
});
