const hre = require('hardhat');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const GAS_PRICE = '6100000000000';

function getChainIdForNetworkName(name) {
    if (name === 'hederaMainnet') return 295;
    if (name === 'hederaTestnet') return 296;
    return hre.network.config.chainId || 0;
}

const SAUCERSWAP_ROUTER_V1 = process.env.SAUCER_ROUTER || "0x0000000000000000000000000000000000004ac0";
let BACKEND_EXECUTOR = process.env.BACKEND_EXECUTOR || ""; // if empty, fallback to deployer
const PYTH_CONTRACT = process.env.PYTH_CONTRACT || "0xA2aa501b19aff244D90cc15a4Cf739D2725B5729";
const HBAR_USD_PRICE_ID =
    "0x3728e591097635310e6341af53db8b7ee42da9b3a8d918f9463ce9cca886dfbd";
const USDT_USD_PRICE_ID =
    "0x2b89b9dc8fdf9f34709a5b106b472f0f39bb6ca9ce04b0fd7f2e971688e2e53b";

async function deployAutoSwapLimitSafe() {
    const router = SAUCERSWAP_ROUTER_V1;
    // Resolve backend executor lazily so we can use the deployer address when not provided
    const [deployer] = await hre.ethers.getSigners();
    const backend = BACKEND_EXECUTOR && BACKEND_EXECUTOR !== "" ? BACKEND_EXECUTOR : await deployer.getAddress();
    console.log('deployer:', deployer);
    console.log('backend:', backend);
    const pyth = PYTH_CONTRACT;
    const hbarUsdId = HBAR_USD_PRICE_ID;
    const usdtUsdId = USDT_USD_PRICE_ID;
    if (!router || !backend || !pyth || !hbarUsdId || !usdtUsdId) {
        throw new Error('Missing env: SAUCER_ROUTER,BACKEND_EXECUTOR,PYTH_CONTRACT,HBAR_USD_PRICE_ID,USDT_USD_PRICE_ID');
    }
    const factory = await hre.ethers.getContractFactory('AutoSwapLimitSafe');
    const contract = await factory.deploy(
        router,
        backend,
        pyth,
        hbarUsdId,
        usdtUsdId,
        { gasPrice: GAS_PRICE, gasLimit: 3_000_000 }
    );
    await contract.waitForDeployment();
    // Initialize WETH (WHBAR) on the contract; tolerate RPC quirks
    try {
        const initTx = await contract.initializeWETH({ gasPrice: GAS_PRICE, gasLimit: 500_000 });
        await initTx.wait();
        console.log('initializeWETH completed');
    } catch (e) {
        console.log('initializeWETH warning:', e.message || String(e));
    }

    // Associate supported tokens to the contract; tolerate failures
    try {
        const tokensResult = await contract.getSupportedTokens();
        const tokens = Array.from(tokensResult);
        const assocTx = await contract.associateTokensToContract(tokens, { gasPrice: GAS_PRICE, gasLimit: 700_000 });
        await assocTx.wait();
        console.log('associateTokensToContract completed');
    } catch (e) {
        console.log('associateTokensToContract warning:', e.message || String(e));
    }
    return contract.target;
}

async function deployMockPriceOracle() {
    const factory = await hre.ethers.getContractFactory('MockPriceOracle');
    const contract = await factory.deploy();
    await contract.waitForDeployment();
    return contract.target;
}

async function main() {
    const [deployer] = await hre.ethers.getSigners();
    const networkName = hre.network.name;
    const chainId = getChainIdForNetworkName(networkName);
    console.log('Network:', networkName, 'ChainId:', chainId);
    console.log('Deployer:', await deployer.getAddress());

    const deploymentDir = path.join(__dirname, '../../src/deployments');
    if (!fs.existsSync(deploymentDir)) fs.mkdirSync(deploymentDir, { recursive: true });
    const outfile = path.join(deploymentDir, `${networkName}.json`);
    const current = fs.existsSync(outfile) ? JSON.parse(fs.readFileSync(outfile, 'utf-8')) : {};

    const results = {};
    console.log('Deploying AutoSwapLimitSafe...');
    results.autoSwapLimitSafe = await deployAutoSwapLimitSafe();
    console.log('Deploying MockPriceOracle...');
    results.mockPriceOracle = await deployMockPriceOracle();
    results.hederaTokenService = 'abstract';
    results.iHederaTokenService = 'interface';

    const data = { ...current, ...results, chainId, network: networkName };
    fs.writeFileSync(outfile, JSON.stringify(data, null, 2));
    console.log('Deployment written to', outfile);
    console.log('Addresses:', results);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
