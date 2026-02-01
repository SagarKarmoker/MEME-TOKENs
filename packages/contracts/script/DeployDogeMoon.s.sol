// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/DogeMoonToken.sol";

contract DeployDogeMoon is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address teamWallet = vm.envAddress("TEAM_WALLET");
        
        vm.startBroadcast(deployerPrivateKey);
        
        DogeMoonToken token = new DogeMoonToken(teamWallet);
        
        vm.stopBroadcast();
        
        console.log("DogeMoonToken deployed at:", address(token));
        console.log("Token Name:", token.name());
        console.log("Token Symbol:", token.symbol());
        console.log("Total Supply:", token.totalSupply() / 1e18);
        console.log("Team Wallet:", teamWallet);
        console.log("Team Allocation:", token.TEAM_ALLOCATION() / 1e18);
    }
}
