# Proxy Implementation Upgrade Attack Demo

This is a demo website that demonstrates a proxy implementation upgrade attack on Base Mainnet.

## Overview

This demo showcases how a malicious actor can exploit a proxy contract by overwriting storage slot 0, which is typically used to store the implementation address.

## Attack Vector

The attack works by:
1. Deploying a SafeProxy contract that points to a legitimate implementation at `0x93fa871935584d52e514b7dae789850e302dce7c`
2. Using a malicious function to overwrite storage slot 0 (where the implementation address is stored)
3. Corrupting the proxy's storage by replacing the implementation address with the malicious value `0x6cb49491eca33dc5a17f4181bee4f791c15cf6f29c2ffae658dc145007d8764d`

## Key Components

- **SafeProxy.sol**: The proxy contract that stores the implementation in storage slot 0
- **SafeImplementation.sol**: A legitimate implementation (not used in this attack)
- **MaliciousImplementation.sol**: A malicious contract that can overwrite any storage slot
- **Frontend**: Next.js app with RainbowKit wallet integration

## Project Structure

- `SafeProxy.sol` - The proxy contract (stores implementation in slot 0)
- `SafeImplementation.sol` - Legitimate implementation contract
- `MaliciousImplementation.sol` - Malicious implementation that can overwrite slot 0
- `src/app/` - Next.js frontend application

## Setup

### Install Dependencies

```bash
npm install
```

### Configure Environment

You'll need to set up a WalletConnect project ID:

1. Go to [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Create a new project
3. Copy your project ID
4. Update `src/app/config.ts` with your project ID

### Get Your WalletConnect Project ID

Replace `YOUR_PROJECT_ID` in `src/app/config.ts` with your actual project ID.

## Deployment

### Deploy to Base Mainnet

```bash
# Set your private key (make sure you have some ETH on Base Mainnet)
export PRIVATE_KEY=your_private_key_here

# Deploy the proxy
npx hardhat run scripts/deploy.ts --network base
```

This will deploy a SafeProxy with the implementation address hardcoded: `0x93fa871935584d52e514b7dae789850e302dce7c`

## Running the Demo

### Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Usage

1. **Connect your wallet** (ensure you're on Base Mainnet - Chain ID: 8453)
2. **Deploy the proxy contract** using the Hardhat deployment script (see above)
3. **Enter the deployed proxy address** in the frontend by clicking "Or Enter Existing Address"
4. **Verify the initial storage** - Storage slot 0 should contain the implementation address
5. **Execute the malicious upgrade** - This will attempt to overwrite storage slot 0
6. **Verify the compromised storage** - Check that storage slot 0 now contains the malicious value: `0x6cb49491eca33dc5a17f4181bee4f791c15cf6f29c2ffae658dc145007d8764d`

### Checking Storage on BaseScan

To verify storage slot 0:
1. Go to [BaseScan](https://basescan.org)
2. Search for your proxy address
3. Go to the "Storage" tab
4. Check slot `0x0000000000000000000000000000000000000000000000000000000000000000`

## How the Attack Works

1. **Normal Operation**: The proxy stores the implementation address in storage slot 0
2. **Attack**: A malicious contract uses `sstore(0, maliciousValue)` to overwrite slot 0
3. **Result**: The implementation address is corrupted, potentially breaking the proxy

## Security Implications

- Storage slot collisions can lead to unexpected behavior
- Proxy contracts must carefully manage storage layout
- Upgrade mechanisms should include proper access controls

## Architecture

### Smart Contracts

- **SafeProxy**: Stores implementation address in storage slot 0 via delegatecall
- **MaliciousImplementation**: Contains a `setValue(bytes32)` function that uses `sstore(0, _value)` to overwrite storage slot 0

### Frontend

Built with:
- Next.js 14
- React 18
- Wagmi v2 for Ethereum interactions
- RainbowKit for wallet connection
- TypeScript for type safety

### Storage Layout

```
Proxy Storage:
Slot 0: Implementation Address (legitimate)
  Before attack: 0x00000000000000000093fa871935584d52e514b7dae789850e302dce7c
  After attack:  0x6cb49491eca33dc5a17f4181bee4f791c15cf6f29c2ffae658dc145007d8764d
```

## Warning

This is for educational purposes only. Do not attempt to use this code maliciously. The demonstration shows how storage slot collisions can lead to proxy corruption.

