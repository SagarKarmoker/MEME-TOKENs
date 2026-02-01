import { useState } from 'react';
import { useAccount, useWriteContract, useChainId, useWaitForTransactionReceipt } from 'wagmi';
import { DOGEMOON_ABI, TOKEN_ADDRESS } from '../abi/dogemoon';
import { parseUnits, formatUnits } from 'viem';
import './TokenActions.css';

export function TokenActions() {
  const { address } = useAccount();
  const chainId = useChainId();
  const [transferTo, setTransferTo] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [burnAmount, setBurnAmount] = useState('');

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

  const { 
    writeContract: transfer,
    data: transferHash,
    isPending: isTransferPending,
    error: transferError 
  } = useWriteContract();

  const { 
    writeContract: burn,
    data: burnHash,
    isPending: isBurnPending,
    error: burnError 
  } = useWriteContract();

  const { isLoading: isTransferConfirming, isSuccess: isTransferSuccess } = useWaitForTransactionReceipt({
    hash: transferHash,
  });

  const { isLoading: isBurnConfirming, isSuccess: isBurnSuccess } = useWaitForTransactionReceipt({
    hash: burnHash,
  });

  const handleTransfer = () => {
    if (!transferTo || !transferAmount) return;
    
    transfer({
      address: getTokenAddress(),
      abi: DOGEMOON_ABI,
      functionName: 'transfer',
      args: [transferTo as `0x${string}`, parseUnits(transferAmount, 18)],
    });
  };

  const handleBurn = () => {
    if (!burnAmount) return;
    
    burn({
      address: getTokenAddress(),
      abi: DOGEMOON_ABI,
      functionName: 'burn',
      args: [parseUnits(burnAmount, 18)],
    });
  };

  return (
    <div className="token-actions">
      <h2>Token Actions</h2>
      
      <div className="actions-grid">
        {/* Transfer Section */}
        <div className="action-card">
          <h3>📤 Transfer</h3>
          <div className="input-group">
            <input
              type="text"
              placeholder="Recipient Address (0x...)"
              value={transferTo}
              onChange={(e) => setTransferTo(e.target.value)}
              disabled={isTransferPending || isTransferConfirming}
            />
            <input
              type="number"
              placeholder="Amount"
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              disabled={isTransferPending || isTransferConfirming}
            />
          </div>
          <button 
            onClick={handleTransfer}
            disabled={!transferTo || !transferAmount || isTransferPending || isTransferConfirming}
            className="action-btn transfer-btn"
          >
            {isTransferPending ? 'Confirm in Wallet...' : 
             isTransferConfirming ? 'Processing...' : 
             'Transfer Tokens'}
          </button>
          {transferHash && (
            <div className={`status ${isTransferSuccess ? 'success' : isTransferConfirming ? 'pending' : ''}`}>
              {isTransferSuccess ? '✅ Transfer confirmed!' : 
               isTransferConfirming ? '⏳ Waiting for confirmation...' :
               `📋 Transaction: ${transferHash.slice(0, 10)}...`}
            </div>
          )}
          {transferError && (
            <div className="status error">
              ❌ Error: {transferError.message}
            </div>
          )}
        </div>

        {/* Burn Section */}
        <div className="action-card burn-card">
          <h3>🔥 Burn</h3>
          <p className="description">Burn tokens to reduce total supply</p>
          <div className="input-group">
            <input
              type="number"
              placeholder="Amount to burn"
              value={burnAmount}
              onChange={(e) => setBurnAmount(e.target.value)}
              disabled={isBurnPending || isBurnConfirming}
            />
          </div>
          <button 
            onClick={handleBurn}
            disabled={!burnAmount || isBurnPending || isBurnConfirming}
            className="action-btn burn-btn"
          >
            {isBurnPending ? 'Confirm in Wallet...' : 
             isBurnConfirming ? 'Processing...' : 
             '🔥 Burn Tokens'}
          </button>
          {burnHash && (
            <div className={`status ${isBurnSuccess ? 'success' : isBurnConfirming ? 'pending' : ''}`}>
              {isBurnSuccess ? '✅ Burn confirmed!' : 
               isBurnConfirming ? '⏳ Waiting for confirmation...' :
               `📋 Transaction: ${burnHash.slice(0, 10)}...`}
            </div>
          )}
          {burnError && (
            <div className="status error">
              ❌ Error: {burnError.message}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="action-card quick-actions">
          <h3>⚡ Quick Actions</h3>
          <div className="quick-btns">
            <a 
              href={`https://app.uniswap.org/#/swap?outputCurrency=${getTokenAddress()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="quick-btn"
            >
              🦄 Buy on Uniswap
            </a>
            <a 
              href={`https://etherscan.io/token/${getTokenAddress()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="quick-btn"
            >
              🔍 View on Etherscan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
