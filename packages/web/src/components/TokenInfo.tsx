import { useAccount, useReadContract, useChainId } from 'wagmi';
import { DOGEMOON_ABI, TOKEN_ADDRESS } from '../abi/dogemoon';
import { formatUnits } from 'viem';
import './TokenInfo.css';

export function TokenInfo() {
  const { address } = useAccount();
  const chainId = useChainId();

  const getTokenAddress = () => {
    switch (chainId) {
      case 1:
        return TOKEN_ADDRESS.mainnet;
      case 11155111:
        return TOKEN_ADDRESS.sepolia;
      case 31337:
        return TOKEN_ADDRESS.hardhat;
      default:
        return TOKEN_ADDRESS.hardhat;
    }
  };

  const { data: name } = useReadContract({
    address: getTokenAddress(),
    abi: DOGEMOON_ABI,
    functionName: 'name',
  });

  const { data: symbol } = useReadContract({
    address: getTokenAddress(),
    abi: DOGEMOON_ABI,
    functionName: 'symbol',
  });

  const { data: totalSupply } = useReadContract({
    address: getTokenAddress(),
    abi: DOGEMOON_ABI,
    functionName: 'totalSupply',
  });

  const { data: balance } = useReadContract({
    address: getTokenAddress(),
    abi: DOGEMOON_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  });

  const { data: tradingEnabled } = useReadContract({
    address: getTokenAddress(),
    abi: DOGEMOON_ABI,
    functionName: 'tradingEnabled',
  });

  const { data: decimals } = useReadContract({
    address: getTokenAddress(),
    abi: DOGEMOON_ABI,
    functionName: 'decimals',
  });

  const formattedBalance = balance !== undefined && decimals !== undefined 
    ? formatUnits(balance, decimals)
    : '0';

  const formattedTotalSupply = totalSupply !== undefined && decimals !== undefined
    ? formatUnits(totalSupply, decimals)
    : '0';

  return (
    <div className="token-info">
      <h2>Token Info</h2>
      <div className="info-grid">
        <div className="info-card">
          <span className="label">Name</span>
          <span className="value">{name || 'Loading...'}</span>
        </div>
        <div className="info-card">
          <span className="label">Symbol</span>
          <span className="value">{symbol || 'Loading...'}</span>
        </div>
        <div className="info-card">
          <span className="label">Total Supply</span>
          <span className="value">
            {formattedTotalSupply !== '0' 
              ? parseFloat(formattedTotalSupply).toLocaleString()
              : 'Loading...'}
          </span>
        </div>
        <div className="info-card">
          <span className="label">Trading Status</span>
          <span className={`value ${tradingEnabled ? 'enabled' : 'disabled'}`}>
            {tradingEnabled !== undefined 
              ? (tradingEnabled ? '🟢 Enabled' : '🔴 Disabled')
              : 'Loading...'}
          </span>
        </div>
        <div className="info-card highlight">
          <span className="label">Your Balance</span>
          <span className="value">
            {parseFloat(formattedBalance).toLocaleString()} {symbol || ''}
          </span>
        </div>
        <div className="info-card">
          <span className="label">Contract Address</span>
          <span className="value address">
            {getTokenAddress().slice(0, 6)}...{getTokenAddress().slice(-4)}
          </span>
        </div>
      </div>
    </div>
  );
}
