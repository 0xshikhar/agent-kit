const {
  Client,
  AccountId,
  PrivateKey,
  ContractCreateFlow,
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

  // Deploy MockUSDC
  console.log('Deploying MockUSDC...');
  const { contractId, solidityAddress } = await deployToHedera({
    network: HEDERA_NETWORK,
    accountId: HEDERA_ACCOUNT_ID,
    privateKey: HEDERA_PRIVATE_KEY,
    contractName: 'MockUSDC',
  });

  // Write deployment info for frontend
  const deploymentDir = path.join(__dirname, '../app/src/deployments');
  if (!fs.existsSync(deploymentDir)) {
    fs.mkdirSync(deploymentDir, { recursive: true });
  }

  const outfile = path.join(
    deploymentDir,
    `hedera-${HEDERA_NETWORK}.json`
  );

  const deploymentInfo = {
    mockUSDC: solidityAddress,
    hederaContractId: contractId,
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
