const {
  Client,
  AccountId,
  PrivateKey,
  ContractCreateFlow,
  ContractExecuteTransaction,
  ContractFunctionParameters,
  Hbar,
} = require('@hashgraph/sdk');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

function getChainIdForHedera(network) {
  if (network === 'mainnet') return 295;
  if (network === 'testnet') return 296;
  if (network === 'previewnet') return 297;
  return 0;
}

function resolveArtifactBytecode(contractName) {
  const possiblePaths = [
    // Hardhat artifacts for sources path set to ./src
    path.join(__dirname, `../artifacts/src/${contractName}.sol/${contractName}.json`),
    // If contract is defined inside a different source filename (e.g., AutoSwapLimitSafe inside AutoSwapLimit.sol)
    path.join(__dirname, `../artifacts/src/AutoSwapLimit.sol/${contractName}.json`),
    path.join(__dirname, `../artifacts/contracts/src/AutoSwapLimit.sol/${contractName}.json`),
    path.join(__dirname, `../artifacts/src/MockPriceOracle.sol/${contractName}.json`),
    path.join(__dirname, `../artifacts/contracts/src/MockPriceOracle.sol/${contractName}.json`),
    // Hardhat artifacts if sources are under contracts/src
    path.join(__dirname, `../artifacts/contracts/src/${contractName}.sol/${contractName}.json`),
    // Alternate layout sometimes used
    path.join(__dirname, `../artifacts/${contractName}.sol/${contractName}.json`),
  ];

  let contractBytecode;
  let foundPath;

  for (const bytecodePath of possiblePaths) {
    if (fs.existsSync(bytecodePath)) {
      const artifact = JSON.parse(fs.readFileSync(bytecodePath, 'utf-8'));
      contractBytecode = artifact.bytecode?.object || artifact.bytecode;
      foundPath = bytecodePath;
      console.log(`   Found artifact: ${foundPath}`);
      break;
    }
  }

  if (!contractBytecode) {
    throw new Error(
      `Contract bytecode not found for ${contractName}. Compile first:\n` +
        `  cd contracts && npm install && npm run compile\n` +
        `Searched paths:\n${possiblePaths.map(p => `  - ${p}`).join('\n')}`
    );
  }

  // Remove 0x prefix if present
  if (contractBytecode.startsWith('0x')) {
    contractBytecode = contractBytecode.slice(2);
  }

  console.log(`   Bytecode length: ${contractBytecode.length} characters`);
  return contractBytecode;
}

async function deployToHedera({ network, accountId, privateKey, contractName }) {
  console.log(`🚀 Deploying ${contractName} to Hedera ${network}...\n`);

  // Initialize client
  const client = network === 'mainnet' ? Client.forMainnet() : network === 'previewnet' ? Client.forPreviewnet() : Client.forTestnet();
  client.setOperator(AccountId.fromString(accountId), PrivateKey.fromString(privateKey));
  client.setDefaultMaxTransactionFee(new Hbar(100));

  console.log(`📡 Network: ${network}`);
  console.log(`👤 Operator: ${accountId}\n`);

  // Resolve bytecode
  const contractBytecode = resolveArtifactBytecode(contractName);

  // Deploy using ContractCreateFlow (no constructor params for MockUSDC)
  const tx = new ContractCreateFlow()
    .setBytecode(contractBytecode)
    .setGas(2_000_000);

  const submit = await tx.execute(client);
  const receipt = await submit.getReceipt(client);
  const contractId = receipt.contractId;

  console.log(`✅ ${contractName} deployed`);
  console.log(`   Contract ID: ${contractId.toString()}`);
  console.log(`   Solidity Address: ${contractId.toSolidityAddress()}\n`);

  return { contractId: contractId.toString(), solidityAddress: contractId.toSolidityAddress() };
}

async function main() {
  const HEDERA_NETWORK = process.env.HEDERA_NETWORK || 'testnet';
  const HEDERA_ACCOUNT_ID = process.env.HEDERA_ACCOUNT_ID;
  const HEDERA_PRIVATE_KEY = process.env.HEDERA_PRIVATE_KEY || process.env.PRIVATE_KEY; // allow fallback

  if (!HEDERA_ACCOUNT_ID || !HEDERA_PRIVATE_KEY) {
    throw new Error('Missing HEDERA_ACCOUNT_ID or HEDERA_PRIVATE_KEY in environment');
  }
  const client = HEDERA_NETWORK === 'mainnet' ? Client.forMainnet() : HEDERA_NETWORK === 'previewnet' ? Client.forPreviewnet() : Client.forTestnet();
  client.setOperator(AccountId.fromString(HEDERA_ACCOUNT_ID), PrivateKey.fromString(HEDERA_PRIVATE_KEY));
  client.setDefaultMaxTransactionFee(new Hbar(100));

  // Read constructor params from env (defaults to YieldCraft-tested values)
  const SAUCER_ROUTER = process.env.SAUCER_ROUTER || '0x0000000000000000000000000000000000004ac0';
  const BACKEND_EXECUTOR = process.env.BACKEND_EXECUTOR || AccountId.fromString(HEDERA_ACCOUNT_ID).toSolidityAddress();
  const PYTH_CONTRACT = process.env.PYTH_CONTRACT || '0xA2aa501b19aff244D90cc15a4Cf739D2725B5729';
  const HBAR_USD_PRICE_ID = process.env.HBAR_USD_PRICE_ID || '0x3728e591097635310e6341af53db8b7ee42da9b3a8d918f9463ce9cca886dfbd';
  const USDT_USD_PRICE_ID = process.env.USDT_USD_PRICE_ID || '0x2b89b9dc8fdf9f34709a5b106b472f0f39bb6ca9ce04b0fd7f2e971688e2e53b';

  function hex32ToBytes(hex) {
    const clean = hex.startsWith('0x') ? hex.slice(2) : hex;
    const buf = Buffer.from(clean, 'hex');
    if (buf.length !== 32) throw new Error(`Invalid bytes32: ${hex}`);
    return buf;
  }

  // 1) Deploy AutoSwapLimitSafe
  console.log('Deploying AutoSwapLimitSafe...');
  const autoSwapBytecode = resolveArtifactBytecode('AutoSwapLimitSafe');
  const autoSwapCtor = new ContractFunctionParameters()
    .addAddress(SAUCER_ROUTER)
    .addAddress(BACKEND_EXECUTOR)
    .addAddress(PYTH_CONTRACT)
    .addBytes32(hex32ToBytes(HBAR_USD_PRICE_ID))
    .addBytes32(hex32ToBytes(USDT_USD_PRICE_ID));

  const autoSwapTx = new ContractCreateFlow()
    .setBytecode(autoSwapBytecode)
    .setGas(3_000_000)
    .setConstructorParameters(autoSwapCtor);

  const autoSwapSubmit = await autoSwapTx.execute(client);
  const autoSwapReceipt = await autoSwapSubmit.getReceipt(client);
  const autoSwapId = autoSwapReceipt.contractId;
  const autoSwapAddr = autoSwapId.toSolidityAddress();
  console.log(`✅ AutoSwapLimitSafe deployed: ${autoSwapId.toString()} (${autoSwapAddr})`);

  // Initialize WETH
  try {
    const initTx = await new ContractExecuteTransaction()
      .setContractId(autoSwapId)
      .setGas(300000)
      .setFunction('initializeWETH')
      .execute(client);
    await initTx.getReceipt(client);
    console.log('   ✓ WETH initialized');
  } catch (e) {
    console.log('   ⚠ initializeWETH failed:', e.message || String(e));
  }

  // Associate USDC & SAUCE
  try {
    const tokens = [
      '0x00000000000000000000000000000000000014F5', // USDC
      '0x0000000000000000000000000000000000120f46', // SAUCE
    ];
    const assocTx = await new ContractExecuteTransaction()
      .setContractId(autoSwapId)
      .setGas(500000)
      .setFunction('associateTokensToContract', new ContractFunctionParameters().addAddressArray(tokens))
      .execute(client);
    await assocTx.getReceipt(client);
    console.log('   ✓ Tokens associated');
  } catch (e) {
    console.log('   ⚠ Token association failed:', e.message || String(e));
  }

  // 2) Deploy MockPriceOracle
  console.log('Deploying MockPriceOracle...');
  const oracleBytecode = resolveArtifactBytecode('MockPriceOracle');
  const oracleTx = new ContractCreateFlow()
    .setBytecode(oracleBytecode)
    .setGas(1_500_000);
  const oracleSubmit = await oracleTx.execute(client);
  const oracleReceipt = await oracleSubmit.getReceipt(client);
  const oracleId = oracleReceipt.contractId;
  const oracleAddr = oracleId.toSolidityAddress();
  console.log(`✅ MockPriceOracle deployed: ${oracleId.toString()} (${oracleAddr})`);

  // Write deployment info for frontend
  const deploymentDir = path.join(__dirname, '../src/deployments');
  if (!fs.existsSync(deploymentDir)) {
    fs.mkdirSync(deploymentDir, { recursive: true });
  }

  const outfile = path.join(
    deploymentDir,
    `hedera-${HEDERA_NETWORK}.json`
  );

  const deploymentInfo = {
    autoSwapLimitSafe: autoSwapAddr,
    autoSwapLimitSafeContractId: autoSwapId.toString(),
    mockPriceOracle: oracleAddr,
    mockPriceOracleContractId: oracleId.toString(),
    hederaTokenService: 'abstract',
    iHederaTokenService: 'interface',
    chainId: getChainIdForHedera(HEDERA_NETWORK),
    network: `hedera-${HEDERA_NETWORK}`,
  };

  fs.writeFileSync(outfile, JSON.stringify(deploymentInfo, null, 2));
  console.log(`📄 Deployment info written to ${outfile}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
