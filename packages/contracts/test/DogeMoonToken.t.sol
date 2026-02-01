// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../src/DogeMoonToken.sol";

contract DogeMoonTokenTest is Test {
    DogeMoonToken public token;
    
    address public owner;
    address public teamWallet;
    address public alice;
    address public bob;
    
    uint256 public constant INITIAL_SUPPLY = 1_000_000_000_000 * 10**18;
    uint256 public constant TEAM_ALLOCATION = 50_000_000_000 * 10**18;
    
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    event TokensBurned(address indexed burner, uint256 amount);
    event TradingEnabled();
    event Blacklisted(address indexed account);
    event Unblacklisted(address indexed account);
    event Whitelisted(address indexed account);

    function setUp() public {
        owner = makeAddr("owner");
        teamWallet = makeAddr("team");
        alice = makeAddr("alice");
        bob = makeAddr("bob");
        
        vm.prank(owner);
        token = new DogeMoonToken(teamWallet);
    }
    
    function test_InitialState() public {
        assertEq(token.name(), "DogeMoon");
        assertEq(token.symbol(), "DOGE2MOON");
        assertEq(token.decimals(), 18);
        assertEq(token.totalSupply(), INITIAL_SUPPLY);
        assertEq(token.MAX_SUPPLY(), INITIAL_SUPPLY);
        assertEq(token.TEAM_ALLOCATION(), TEAM_ALLOCATION);
        assertEq(token.tradingEnabled(), false);
        
        // Check allocations
        assertEq(token.balanceOf(teamWallet), TEAM_ALLOCATION);
        assertEq(token.balanceOf(owner), INITIAL_SUPPLY - TEAM_ALLOCATION);
    }
    
    function test_EnableTrading() public {
        vm.expectEmit(true, true, true, true);
        emit TradingEnabled();
        
        vm.prank(owner);
        token.enableTrading();
        assertTrue(token.tradingEnabled());
    }
    
    function test_RevertWhen_EnableTradingTwice() public {
        vm.prank(owner);
        token.enableTrading();
        
        vm.prank(owner);
        vm.expectRevert("Trading already enabled");
        token.enableTrading();
    }
    
    function test_RevertWhen_EnableTradingByNonOwner() public {
        vm.prank(alice);
        vm.expectRevert();
        token.enableTrading();
    }
    
    function test_TransferBeforeTradingEnabled() public {
        // Whitelisted addresses can transfer
        vm.prank(owner);
        token.transfer(alice, 1000);
        assertEq(token.balanceOf(alice), 1000);
    }
    
    function test_RevertWhen_TransferBeforeTradingEnabled() public {
        // Give alice some tokens
        vm.prank(owner);
        token.transfer(alice, 1000);
        
        // Non-whitelisted transfer should fail
        vm.prank(alice);
        vm.expectRevert("Trading not enabled");
        token.transfer(bob, 500);
    }
    
    function test_TransferAfterTradingEnabled() public {
        vm.prank(owner);
        token.transfer(alice, 1000);
        
        vm.prank(owner);
        token.enableTrading();
        
        vm.prank(alice);
        token.transfer(bob, 500);
        
        assertEq(token.balanceOf(alice), 500);
        assertEq(token.balanceOf(bob), 500);
    }
    
    function test_Blacklist() public {
        vm.prank(owner);
        token.addToBlacklist(alice);
        assertTrue(token.blacklist(alice));
    }
    
    function test_RevertWhen_TransferFromBlacklisted() public {
        vm.prank(owner);
        token.transfer(alice, 1000);
        
        vm.prank(owner);
        token.addToBlacklist(alice);
        vm.prank(owner);
        token.enableTrading();
        
        vm.prank(alice);
        vm.expectRevert("Address blacklisted");
        token.transfer(bob, 500);
    }
    
    function test_RevertWhen_TransferToBlacklisted() public {
        vm.prank(owner);
        token.transfer(alice, 1000);
        
        vm.prank(owner);
        token.addToBlacklist(bob);
        vm.prank(owner);
        token.enableTrading();
        
        vm.prank(alice);
        vm.expectRevert("Address blacklisted");
        token.transfer(bob, 500);
    }
    
    function test_RemoveFromBlacklist() public {
        vm.prank(owner);
        token.addToBlacklist(alice);
        vm.prank(owner);
        token.removeFromBlacklist(alice);
        assertFalse(token.blacklist(alice));
    }
    
    function test_Whitelist() public {
        vm.prank(owner);
        token.addToWhitelist(alice);
        assertTrue(token.whitelist(alice));
    }
    
    function test_Burn() public {
        uint256 burnAmount = 1000;
        uint256 initialBalance = token.balanceOf(owner);
        
        vm.expectEmit(true, true, true, true);
        emit TokensBurned(owner, burnAmount);
        
        vm.prank(owner);
        token.burn(burnAmount);
        
        assertEq(token.balanceOf(owner), initialBalance - burnAmount);
        assertEq(token.totalSupply(), INITIAL_SUPPLY - burnAmount);
    }
    
    function test_BurnFrom() public {
        uint256 burnAmount = 1000;
        
        vm.prank(owner);
        token.transfer(alice, burnAmount * 2);
        
        vm.prank(alice);
        token.approve(address(this), burnAmount);
        
        token.burnFrom(alice, burnAmount);
        
        assertEq(token.balanceOf(alice), burnAmount);
    }
    
    function test_Permit() public {
        uint256 ownerPrivateKey = 0xA11CE;
        address permitOwner = vm.addr(ownerPrivateKey);
        
        vm.prank(owner);
        token.transfer(permitOwner, 1000);
        
        uint256 deadline = block.timestamp + 1 days;
        uint256 nonce = token.nonces(permitOwner);
        uint256 value = 500;
        
        bytes32 structHash = keccak256(
            abi.encode(
                keccak256("Permit(address owner,address spender,uint256 value,uint256 nonce,uint256 deadline)"),
                permitOwner,
                bob,
                value,
                nonce,
                deadline
            )
        );
        
        bytes32 hash = keccak256(
            abi.encodePacked(
                "\x19\x01",
                token.DOMAIN_SEPARATOR(),
                structHash
            )
        );
        
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(ownerPrivateKey, hash);
        
        token.permit(permitOwner, bob, value, deadline, v, r, s);
        
        assertEq(token.allowance(permitOwner, bob), value);
    }
    
    function test_RecoverETH() public {
        vm.deal(address(token), 1 ether);
        
        uint256 ownerBalanceBefore = owner.balance;
        vm.prank(owner);
        token.recoverETH();
        
        assertEq(owner.balance - ownerBalanceBefore, 1 ether);
        assertEq(address(token).balance, 0);
    }
    
    function test_RevertWhen_RecoverTokensSelf() public {
        vm.prank(owner);
        vm.expectRevert("Cannot recover DOGE2MOON");
        token.recoverTokens(address(token), 1000);
    }
    
    function test_RevertWhen_BlacklistOwner() public {
        vm.prank(owner);
        vm.expectRevert("Cannot blacklist owner");
        token.addToBlacklist(owner);
    }
}
