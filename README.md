# DogeMoon ERC20 Token Platform

A production-ready ERC20 token implementation with a modern web interface for token interaction. This monorepo contains smart contracts built with Foundry and a React-based frontend powered by Vite and Wagmi.

## Overview

DogeMoon (DOGE2MOON) is an ERC20-compliant token with advanced features including burnable supply, gasless approvals via EIP-2612, and comprehensive trading controls. The platform includes a user-friendly web interface for wallet connection, balance checking, and token operations.

## Project Structure

```
erc20-meme-monorepo/
├── packages/
│   ├── contracts/          # Smart contracts (Foundry)
│   │   ├── src/
│   │   │   └── DogeMoonToken.sol
│   │   ├── test/
│   │   │   └── DogeMoonToken.t.sol
│   │   └── script/
│   │       ├── DeployDogeMoon.s.sol
│   │       └── EnableTrading.s.sol
│   └── web/                # Frontend application (Vite + React)
│       ├── src/
│       │   ├── components/
│       │   ├── abi/
│       │   ├── App.tsx
│       │   └── wagmi.ts
│       └── .env.example
├── package.json
└── turbo.json
```

## Prerequisites

- Node.js 18.0.0 or higher
- pnpm 8.0.0 or higher
- Foundry toolkit (for smart contract development)

## Installation

### 1. Install Dependencies

```bash
# Install monorepo dependencies
npm install

# Install smart contract dependencies
cd packages/contracts
forge install
```

### 2. Configure Environment Variables

```bash
cd packages/web
cp .env.example .env.local
```

Edit `.env.local` with your API keys:
- `VITE_WC_PROJECT_ID` - WalletConnect project identifier
- `VITE_ALCHEMY_API_KEY` - Alchemy API key for RPC access

For contract deployment, create a `.env` file in `packages/contracts`:
- `PRIVATE_KEY` - Deployer private key
- `TEAM_WALLET` - Team wallet address for token allocation
- `ALCHEMY_API_KEY` - Alchemy API key for deployment
- `ETHERSCAN_API_KEY` - For contract verification

## Development

### Smart Contracts

```bash
# Compile contracts
npm run contracts:build

# Run test suite
npm run contracts:test

# Run tests with verbose output
npm run contracts:test:verbose

# Generate coverage report
npm run contracts:coverage

# Deploy to local network
npm run contracts:deploy:local

# Deploy to Sepolia testnet
npm run contracts:deploy:testnet

# Deploy to mainnet
npm run contracts:deploy:mainnet
```

### Frontend Application

```bash
# Start development server
npm run web:dev

# Build for production
npm run web:build

# Preview production build
npm run web:preview
```

## Deployment

### Sepolia Testnet

The DogeMoon token has been deployed to Sepolia testnet:

- **Contract Address**: `0x149E2A8C15c81b7Ccb901C62D2De5C24A5467d06`
- **Network**: Ethereum Sepolia Testnet (Chain ID: 11155111)
- **Trading Status**: Enabled
- **Verification**: Verified on Etherscan

View the contract on [Etherscan Sepolia](https://sepolia.etherscan.io/address/0x149E2A8C15c81b7Ccb901C62D2De5C24A5467d06).

## Features

### Smart Contract Capabilities

| Feature | Description |
|---------|-------------|
| ERC20 Standard | Fully compliant with ERC20 specification |
| Burnable | Token holders can permanently burn tokens to reduce supply |
| Permit (EIP-2612) | Gasless token approvals via off-chain signatures |
| Ownable | Administrative functions restricted to contract owner |
| Trading Controls | Whitelist and blacklist functionality for address management |
| Anti-Bot Protection | Trading can be enabled/disabled by owner |
| Emergency Recovery | Owner can recover accidentally sent ETH or ERC20 tokens |

### Frontend Capabilities

| Feature | Description |
|---------|-------------|
| Wallet Integration | Connect via MetaMask or other injected wallets using Wagmi |
| Token Information | Display name, symbol, total supply, and trading status |
| Balance Display | Real-time balance updates for connected wallet |
| Token Transfers | Send tokens to any valid Ethereum address |
| Token Burning | Burn tokens directly through the interface |
| Multi-Chain Support | Compatible with Mainnet, Sepolia, and local Hardhat networks |

## Token Economics

| Parameter | Value |
|-----------|-------|
| Name | DogeMoon |
| Symbol | DOGE2MOON |
| Total Supply | 1,000,000,000,000 (1 Trillion tokens) |
| Decimals | 18 |
| Team Allocation | 50,000,000,000 (5% of total supply) |
| Standard | ERC20 with EIP-2612 (Permit) |

## Security Considerations

- Smart contracts built using OpenZeppelin's battle-tested libraries
- Owner account cannot be blacklisted (prevents accidental lockout)
- Trading is disabled by default and must be explicitly enabled by owner
- Comprehensive test coverage with 20+ test cases
- Contract verified on Etherscan for transparency
- Reentrancy protection via OpenZeppelin's implementation

## Testing

The test suite covers:
- Initial token distribution and allocations
- Transfer functionality (before and after trading enabled)
- Blacklist and whitelist mechanisms
- Token burning operations
- Permit (EIP-2612) signature validation
- Owner administrative functions
- Emergency recovery procedures

Run the full test suite:
```bash
cd packages/contracts
forge test
```

## Technology Stack

### Smart Contracts
- Solidity 0.8.20
- Foundry (Forge, Cast, Anvil)
- OpenZeppelin Contracts 5.0

### Frontend
- React 19
- TypeScript
- Vite 7
- Wagmi 3.x (Ethereum interactions)
- TanStack Query (Data fetching)

### Development Tools
- Turbo (Monorepo orchestration)
- pnpm (Package management)
- ESLint (Linting)

## Architecture

### Smart Contract Design

The `DogeMoonToken` contract inherits from:
- `ERC20` - Standard token implementation
- `ERC20Burnable` - Burn functionality
- `ERC20Permit` - Gasless approvals
- `Ownable` - Access control

Key design decisions:
1. Trading controls prevent trading until explicitly enabled
2. Whitelist allows specific addresses to trade before general availability
3. Blacklist prevents malicious actors from participating
4. Team allocation is minted at deployment and immediately available

### Frontend Architecture

The web application uses a component-based architecture:
- `TokenInfo`: Displays token metadata and user balance
- `TokenActions`: Provides transfer and burn functionality
- `wagmi.ts`: Centralized Ethereum configuration
- Contract ABI integration for type-safe interactions

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details.

## Acknowledgments

- OpenZeppelin for secure smart contract libraries
- Foundry team for excellent Ethereum development tools
- Wagmi team for React hooks for Ethereum
