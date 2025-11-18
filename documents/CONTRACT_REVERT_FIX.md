# CONTRACT_REVERT_EXECUTED Fix

## Problem
Backend was getting `CONTRACT_REVERT_EXECUTED` error when creating swap orders:
```
receipt for transaction contained error status CONTRACT_REVERT_EXECUTED
```

## Root Cause
**Parameter encoding mismatch** in `ContractFunctionParameters.addUint256()`:

- **Alpha-hash (broken)**: Used `Long.fromString(value)` to pass uint256 parameters
- **Yeildcraft (working)**: Passed strings directly to `addUint256()`

The Hedera SDK's `addUint256()` method accepts strings for large numbers, but TypeScript types don't reflect this. Using `Long.fromString()` caused incorrect ABI encoding, making the contract reject the transaction.

## Solution
Changed all auto-swap tools to pass **strings directly** with `as any` cast:

### Before (Broken)
```typescript
import Long from "long";

const functionParams = new ContractFunctionParameters()
  .addUint256(Long.fromString(minAmountOutUint))
  .addUint256(Long.fromString(triggerPriceScaled))
  .addUint256(expirationTime);
```

### After (Fixed)
```typescript
const functionParams = new ContractFunctionParameters()
  .addUint256(minAmountOutUint as any)  // string
  .addUint256(triggerPriceScaled as any)  // string
  .addUint256(BigInt(expirationTime).toString() as any);  // string
```

## Files Changed
- ✅ `backend/my-custom-plugins/tools/auto-swap-agent/create-swap-order.ts`
- ✅ `backend/my-custom-plugins/tools/auto-swap-agent/get-order-details.ts`
- ✅ `backend/my-custom-plugins/tools/auto-swap-agent/execute-swap-order.ts`
- ✅ `backend/my-custom-plugins/tools/auto-swap-agent/monitor-orders.ts`

## Why `as any` Cast?
The Hedera SDK TypeScript definitions show:
```typescript
addUint256(value: number | BigNumber | Long): ContractFunctionParameters
```

But the **runtime implementation accepts strings** for large uint256 values. The `as any` cast bypasses the incorrect type check while allowing proper encoding.

## Testing
After fix, test with:
```bash
cd backend
npm run dev:terminal
# Try: "swap 10 HBAR for USDC at 0.1"
```

Should now successfully create orders without `CONTRACT_REVERT_EXECUTED`.

## Reference
Compared with working yeildcraft implementation at:
`/Users/shikharsingh/Downloads/code/hedera/delhi/yeildcraft/agents/my-custom-plugins/tools/auto-swap-agent/create-swap-order.ts`
