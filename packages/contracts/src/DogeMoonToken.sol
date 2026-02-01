// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title DogeMoonToken
 * @dev A meme coin inspired by Doge and Moon missions
 * Total Supply: 1,000,000,000,000 (1 Trillion)
 * Features: Burnable, Permit (gasless approvals), Ownable
 */
contract DogeMoonToken is ERC20, ERC20Burnable, ERC20Permit, Ownable {
    
    uint256 public constant MAX_SUPPLY = 1_000_000_000_000 * 10**18; // 1 Trillion tokens
    uint256 public constant TEAM_ALLOCATION = 50_000_000_000 * 10**18; // 5% team allocation
    
    bool public tradingEnabled;
    mapping(address => bool) public blacklist;
    mapping(address => bool) public whitelist;
    
    event TradingEnabled();
    event Blacklisted(address indexed account);
    event Unblacklisted(address indexed account);
    event Whitelisted(address indexed account);
    event TokensBurned(address indexed burner, uint256 amount);
    
    modifier canTrade(address from, address to) {
        // Allow burns (to address(0)) and mints (from address(0)) even when trading is disabled
        if (to != address(0) && from != address(0)) {
            require(tradingEnabled || whitelist[from] || whitelist[to], "Trading not enabled");
        }
        require(!blacklist[from] && !blacklist[to], "Address blacklisted");
        _;
    }
    
    constructor(address _teamWallet) 
        ERC20("DogeMoon", "DOGE2MOON") 
        ERC20Permit("DogeMoon")
        Ownable(msg.sender)
    {
        require(_teamWallet != address(0), "Invalid team wallet");
        
        // Whitelist team and owner first
        whitelist[_teamWallet] = true;
        whitelist[msg.sender] = true;
        
        // Mint team allocation
        _mint(_teamWallet, TEAM_ALLOCATION);
        
        // Mint remaining supply to contract creator
        _mint(msg.sender, MAX_SUPPLY - TEAM_ALLOCATION);
        
        // Initially disable trading
        tradingEnabled = false;
    }
    
    function enableTrading() external onlyOwner {
        require(!tradingEnabled, "Trading already enabled");
        tradingEnabled = true;
        emit TradingEnabled();
    }
    
    function addToBlacklist(address account) external onlyOwner {
        require(account != owner(), "Cannot blacklist owner");
        blacklist[account] = true;
        emit Blacklisted(account);
    }
    
    function removeFromBlacklist(address account) external onlyOwner {
        blacklist[account] = false;
        emit Unblacklisted(account);
    }
    
    function addToWhitelist(address account) external onlyOwner {
        whitelist[account] = true;
        emit Whitelisted(account);
    }
    
    function removeFromWhitelist(address account) external onlyOwner {
        whitelist[account] = false;
    }
    
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20)
        canTrade(from, to)
    {
        super._update(from, to, value);
    }
    
    function burn(uint256 value) public override {
        super.burn(value);
        emit TokensBurned(msg.sender, value);
    }
    
    function burnFrom(address account, uint256 value) public override {
        super.burnFrom(account, value);
        emit TokensBurned(account, value);
    }
    
    // Emergency function to recover stuck ETH
    function recoverETH() external onlyOwner {
        (bool success,) = payable(owner()).call{value: address(this).balance}("");
        require(success, "ETH transfer failed");
    }
    
    // Emergency function to recover stuck ERC20 tokens
    function recoverTokens(address token, uint256 amount) external onlyOwner {
        require(token != address(this), "Cannot recover DOGE2MOON");
        IERC20(token).transfer(owner(), amount);
    }
    
    receive() external payable {}
}
