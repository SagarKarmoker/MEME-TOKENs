import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { TokenInfo } from './components/TokenInfo';
import { TokenActions } from './components/TokenActions';
import './App.css';

function App() {
  const { isConnected, address } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <div className="app">
      <header className="header">
        <div className="logo-container">
          <span className="logo">🚀</span>
          <h1>DogeMoon</h1>
          <span className="subtitle">$DOGE2MOON</span>
        </div>
        <div className="wallet-section">
          {isConnected ? (
            <div className="connected">
              <span>{address?.slice(0, 6)}...{address?.slice(-4)}</span>
              <button onClick={() => disconnect()} className="disconnect-btn">
                Disconnect
              </button>
            </div>
          ) : (
            <button 
              onClick={() => connect({ connector: connectors[0] })} 
              className="connect-btn"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </header>

      <main className="main">
        {!isConnected ? (
          <div className="connect-prompt">
            <h2>Welcome to DogeMoon 🌙</h2>
            <p>The ultimate meme coin experience on Ethereum</p>
            <div className="features">
              <div className="feature">
                <span className="icon">🔥</span>
                <h3>Burnable</h3>
                <p>Deflationary token mechanics</p>
              </div>
              <div className="feature">
                <span className="icon">🛡️</span>
                <h3>Secure</h3>
                <p>Built with OpenZeppelin standards</p>
              </div>
              <div className="feature">
                <span className="icon">⚡</span>
                <h3>Fast</h3>
                <p>Gasless approvals with Permit</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="dashboard">
            <TokenInfo />
            <TokenActions />
          </div>
        )}
      </main>

      <footer className="footer">
        <p>🚀 DogeMoon Token - To the Moon and Beyond 🌙</p>
        <div className="links">
          <a href="https://etherscan.io" target="_blank" rel="noopener noreferrer">Etherscan</a>
          <a href="https://uniswap.org" target="_blank" rel="noopener noreferrer">Uniswap</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
