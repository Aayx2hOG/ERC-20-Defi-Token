// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyToken is ERC20 {
    uint constant INITIAL_SUPPLY = 100000 * (10 ** 18);

    constructor() ERC20("AayushToken", "AAY") {
        _mint(msg.sender, INITIAL_SUPPLY);
    }
}
