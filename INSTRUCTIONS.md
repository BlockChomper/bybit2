# Setup Instructions

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure WalletConnect

1. Go to [https://cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Create a new project
3. Copy your Project ID
4. Update `src/app/config.ts`:

```typescript
export const config = getDefaultConfig({
  appName: 'Proxy Upgrade Attack Demo',
  projectId: 'YOUR_PROJECT_ID_HERE', // Replace with your project ID
  chains: [base as any, baseSepolia as any],
  ssr: true,
})
```

### 3. Deploy the Proxy Contract

```bash
# Set your private key (ensure you have ETH on Base Mainnet)
export PRIVATE_KEY=your_private_key_here

# Deploy
npx hardhat run scripts/deploy.ts --network base
```

This will output:
```
Proxy deployed to: 0x...
Implementation: 0x93fa871935584d52e514b7dae789850e302dce7c
```

Save the proxy address for the frontend.

### 4. Run the Frontend

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Use the Demo

1. **Connect Wallet**: Click "Connect Wallet" and select Base Mainnet
2. **Enter Proxy Address**: Click "Enter Deployed Proxy Address" and paste your deployed proxy address
3. **Check Initial Storage**: Click "Check Storage Slot 0" to see the implementation address
4. **Execute Attack**: Click "Execute Malicious Upgrade" 
5. **Verify Attack**: Check storage slot 0 on [BaseScan](https://basescan.org) to see it now contains the malicious value

## Verify Storage on BaseScan

1. Visit [basescan.org](https://basescan.org)
2. Search for your proxy contract address
3. Go to the "Storage" tab
4. Look at slot `0x0000000000000000000000000000000000000000000000000000000000000000`
5. You should see the malicious value: `0x6cb49491eca33dc5a17f4181bee4f791c15cf6f29c2ffae658dc145007d8764d`

## Expected Results

**Before Attack:**
- Storage slot 0: `0x00000000000000000093fa871935584d52e514b7dae789850e302dce7c` (implementation address)

**After Attack:**
- Storage slot 0: `0x6cb49491eca33dc5a17f4181bee4f791c15cf6f29c2ffae658dc145007d8764d` (malicious value)

## Troubleshooting

### Wallet doesn't connect
- Make sure you have `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` set in `.env`
- Clear browser cache and try again

### Transaction fails
- Ensure you have enough ETH for gas on Base Mainnet
- Verify the proxy address is correct
- Check that the implementation at `0x93fa871935584d52e514b7dae789850e302dce7c` exists

### Can't see storage changes
- Use the exact slot address: `0x0000000000000000000000000000000000000000000000000000000000000000`
- Check if your transaction was successful on BaseScan
- Verify you're looking at the correct contract address


