// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/DogeMoonToken.sol";

contract EnableTrading is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address payable tokenAddress = payable(vm.envAddress("TOKEN_ADDRESS"));
        
        vm.startBroadcast(deployerPrivateKey);
        
        DogeMoonToken token = DogeMoonToken(tokenAddress);
        token.enableTrading();
        
        vm.stopBroadcast();
        
        console.log("Trading enabled for token:", tokenAddress);
        console.log("Trading Status:", token.tradingEnabled());
    }
}
