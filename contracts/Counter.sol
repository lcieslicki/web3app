// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public count;

    event CounterIncremented(address indexed sender, uint256 newValue);

    function increment() external {
        count += 1;
        emit CounterIncremented(msg.sender, count);
    }
}
