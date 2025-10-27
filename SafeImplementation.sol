// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title SafeImplementation - Legitimate Safe Implementation
 * @dev This represents a legitimate Safe implementation
 */
contract SafeImplementation {
    uint256 private storedValue;
    
    function setValue(address recipient) external payable {
        storedValue = uint256(uint160(recipient));
    }
    
    function getValue() external view returns (uint256) {
        return storedValue;
    }
}
