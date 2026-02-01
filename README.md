# ERC20 Meme Coin Monorepo

A complete ERC20 meme coin project with smart contracts, testing, and a modern web interface.

## 🚀 Project Structure

```
erc20-meme-monorepo/
├── packages/
│   ├── contracts/          # Foundry smart contracts
│   │   ├── src/
│   │   │   └── DogeMoonToken.sol
│   │   ├── test/
│   │   │   └── DogeMoonToken.t.sol
│   │   └── script/
│   │       ├── DeployDogeMoon.s.sol
│   │       └── EnableTrading.s.sol
│   └── web/                # Vite + React + Wagmi frontend
│       ├── src/
│       │   ├── components/
│       │   ├── abi/
│       │   ├── App.tsx
│       │   └── wagmi.ts
│       └── .env.example
├── package.json
└── turbo.json
```

## 📋 Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- Foundry (for smart contracts)

## 🛠️ Setup

### 1. Install Dependencies

```bash
# Install monorepo dependencies
npm install

# Install contract dependencies
cd packages/contracts
forge install
```

### 2. Configure Environment

```bash
cd packages/web
cp .env.example .env.local
# Edit .env.local with your API keys
```

## 🧪 Development

### Smart Contracts

```bash
# Build contracts
npm run contracts:build

# Run tests
npm run contracts:test

# Deploy locally
npm run contracts:deploy:local

# Deploy to testnet (requires PRIVATE_KEY and TEAM_WALLET in .env)
forge script script/DeployDogeMoon.s.sol --rpc-url sepolia --broadcast --verify
```

### Web Frontend

```bash
# Start development server
npm run web:dev

# Build for production
npm run web:build
```

## 🚀 Deployment

The smart contract has been deployed to Sepolia testnet:

- **Contract Address**: `0x149E2A8C15c81b7Ccb901C62D2De5C24A5467d06`
- **Network**: Ethereum Sepolia Testnet
- **Trading Status**: Enabled
- **Block Explorer**: [Etherscan Sepolia](https://sepolia.etherscan.io/address/0x149E2A8C15c81b7Ccb901C62D2De5C24A5467d06)

The web application is configured to interact with this deployed contract on Sepolia.

## 🎯 Features

### Smart Contract (DogeMoonToken)
- **ERC20 Standard**: Fully compliant ERC20 token
- **Burnable**: Users can burn tokens to reduce supply
- **Permit**: Gasless approvals via EIP-2612
- **Ownable**: Owner-controlled functions
- **Trading Controls**: Whitelist/blacklist functionality
- **Anti-Bot**: Trading can be enabled/disabled
- **Emergency Recovery**: Recover stuck ETH/tokens

### Frontend
- **Wallet Integration**: Wagmi for seamless wallet connection
- **Token Info Display**: Real-time balance, total supply, trading status
- **Transfer Functionality**: Send tokens to any address
- **Burn Functionality**: Burn tokens directly from UI
- **Multi-Chain Support**: Mainnet, Sepolia, Hardhat local

## 📦 Contract Details

- **Name**: DogeMoon
- **Symbol**: DOGE2MOON
- **Total Supply**: 1,000,000,000,000 (1 Trillion)
- **Decimals**: 18
- **Team Allocation**: 50,000,000,000 (5%)

## 🔐 Security

- Built with OpenZeppelin contracts
- Owner cannot blacklist themselves
- Trading starts disabled (owner must enable)
- Comprehensive test suite

## 📄 License

MIT
