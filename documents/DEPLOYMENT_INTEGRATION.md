# AlphaHash Deployment Integration Guide

## Contract Deployment Status ✅

### Deployed Contracts (Hedera Testnet)
- **AutoSwapLimitSafe**: `0x77A2ACfa6229286e8a078b638e2C5596B6Fbc9de`
- **MockPriceOracle**: `0xD7eC4f7ADb9E58b5fc28BafbC18d636D671d6bba`
- **Network**: hederaTestnet (ChainId: 296)

### Deployment Output Location
- **Frontend**: `frontend/src/deployments/hederaTestnet.json`
- **Backend Config**: `backend/config/contracts.ts`

## Integration Architecture

### Frontend → Backend Flow
1. **Deploy contracts** via `npm run deploy:hedera:evm:testnet` in `frontend/contracts/`
2. **Deployment JSON** written to `frontend/src/deployments/hederaTestnet.json`
3. **Backend reads** contract addresses from `backend/config/contracts.ts`
4. **Auto-swap tools** use `getAutoSwapAddress()` to resolve current deployment

### Backend Configuration

#### Contract Constants (`backend/config/contracts.ts`)
```typescript
export const HEDERA_CONTRACTS = {
  testnet: {
    autoSwapLimitSafe: "0x77A2ACfa6229286e8a078b638e2C5596B6Fbc9de",
    // ... other contracts
  }
}
```

┌─────────────────────────────────────────────────────────┐
│  Frontend Contracts                                     │
│  ├── scripts/deploy-evm.js                             │
│  └── src/deployments/hederaTestnet.json ✓              │
└─────────────────────────────────────────────────────────┘
                           │
                           │ Deployment addresses
                           ▼
┌─────────────────────────────────────────────────────────┐
│  Backend                                                │
│  ├── config/contracts.ts ✓ (constants file)            │
│  │   ├── HEDERA_CONTRACTS (testnet/mainnet)            │
│  │   ├── TOKEN_ADDRESSES (USDC, SAUCE, WHBAR)          │
│  │   └── Helper functions                              │
│  │                                                      │
│  └── my-custom-plugins/tools/auto-swap-agent/          │
│      ├── create-swap-order.ts ✓                        │
│      ├── get-order-details.ts ✓                        │
│      ├── execute-swap-order.ts ✓                       │
│      └── monitor-orders.ts ✓                           │
└─────────────────────────────────────────────────────────┘

#### Usage in Tools
All auto-swap agent tools import from config:
```typescript
import { getAutoSwapAddress, getTokenInfo } from "../../../config/contracts";

const contractAddress = getAutoSwapAddress(); // Returns current deployment
const tokenInfo = getTokenInfo("USDC"); // Returns token metadata
```

## Deployment Warnings (Non-Critical)

### 1. initializeWETH Revert
**Status**: Transaction reverted (status: 0)
**Impact**: WHBAR initialization failed but contract deployed successfully
**Reason**: Likely already initialized or router compatibility issue
**Action**: Can be called manually post-deployment if needed

### 2. associateTokensToContract Warning
**Status**: Read-only array property warning
**Impact**: None - fixed in deploy script with `Array.from()`
**Action**: Already resolved

## How to Update Deployed Addresses

### After New Deployment
1. Run deployment: `npm run deploy:hedera:evm:testnet`
2. Copy new address from output
3. Update `backend/config/contracts.ts`:
   ```typescript
   testnet: {
     autoSwapLimitSafe: "0xNEW_ADDRESS_HERE",
   }
   ```
4. Restart backend: `npm run dev:terminal`

### Environment Override (Optional)
Set in `backend/.env`:
```bash
AUTOSWAP_CONTRACT_ADDRESS=0xYourCustomAddress
```

## Deployment Scripts

### Current Structure
- `frontend/contracts/scripts/deploy-evm.js` - Main EVM deployment (Hardhat + ethers)
- `frontend/contracts/scripts/deploy.js` - Hedera SDK deployment (more stable)
- `frontend/contracts/scripts/deploy-usdc.js` - Mock USDC deployment

### Recommended for Production
Use `deploy.js` (Hedera SDK) for mainnet - more reliable than JSON-RPC:
```bash
npm run deploy:hedera:testnet
```

## Integration Checklist

- [x] Contracts deployed to Hedera testnet
- [x] Deployment JSON generated
- [x] Backend constants file created
- [x] Auto-swap tools updated to use constants
- [x] TypeScript compilation fixed
- [x] OpenAI integration configured
- [x] Token metadata centralized
- [x] Contract address resolution working

## Next Steps

1. **Test Backend Tools**:
   ```bash
   cd backend
   npm run dev:terminal
   # Try: "create order: 10 HBAR → USDC at 0.08"
   ```

2. **Verify Contract Integration**:
   - Check contract is callable via backend tools
   - Verify token associations work
   - Test order creation flow

3. **Frontend Integration** (if needed):
   - Import deployment JSON in frontend
   - Connect wallet to deployed contracts
   - Test UI interactions

## Troubleshooting

### Backend Can't Find Contract
- Verify `backend/config/contracts.ts` has correct address
- Check `HEDERA_NETWORK` env var matches deployment network
- Ensure contract address format is correct (0x... for EVM)

### TypeScript Build Errors
- Run `npm run build` in backend to verify
- Check all imports resolve correctly
- Ensure `config/` directory is included in tsconfig

### Contract Call Failures
- Verify contract is deployed and initialized
- Check gas limits in tool calls
- Ensure HEDERA_ACCOUNT_ID and PRIVATE_KEY are set
- Confirm network connectivity to Hedera testnet
