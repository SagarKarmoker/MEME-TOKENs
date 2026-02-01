import { createConfig, http } from 'wagmi';
import { mainnet, sepolia, hardhat } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

export const config = createConfig({
  chains: [mainnet, sepolia, hardhat],
  connectors: [
    injected(),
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
