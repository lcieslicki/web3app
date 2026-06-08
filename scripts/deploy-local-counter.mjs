import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import solc from 'solc';
import { createPublicClient, createWalletClient, http } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const isDocker = fs.existsSync('/.dockerenv');
const defaultRpcUrl = isDocker ? 'http://anvil:8545' : 'http://127.0.0.1:8545';
const rpcUrl = process.env.ANVIL_RPC_URL ?? defaultRpcUrl;
const privateKey = process.env.ANVIL_PRIVATE_KEY;

if (!privateKey) {
  console.error('ANVIL_PRIVATE_KEY is required. Use a local Anvil test key only; do not commit it.');
  process.exit(1);
}

const sourcePath = path.join(root, 'contracts', 'Counter.sol');
const source = fs.readFileSync(sourcePath, 'utf8');
const input = {
  language: 'Solidity',
  sources: {
    'Counter.sol': { content: source }
  },
  settings: {
    outputSelection: {
      '*': {
        '*': ['abi', 'evm.bytecode.object']
      }
    }
  }
};

const output = JSON.parse(solc.compile(JSON.stringify(input)));
const errors = output.errors?.filter((entry) => entry.severity === 'error') ?? [];

if (errors.length > 0) {
  for (const error of errors) {
    console.error(error.formattedMessage);
  }
  process.exit(1);
}

const contract = output.contracts['Counter.sol'].Counter;
const bytecode = `0x${contract.evm.bytecode.object}`;
const account = privateKeyToAccount(privateKey.startsWith('0x') ? privateKey : `0x${privateKey}`);
const chain = {
  id: 31337,
  name: 'Anvil Local',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: { default: { http: [rpcUrl] } }
};

const walletClient = createWalletClient({ account, chain, transport: http(rpcUrl) });
const publicClient = createPublicClient({ chain, transport: http(rpcUrl) });

console.log(`Deploying Counter to ${rpcUrl} from ${account.address}`);
const hash = await walletClient.deployContract({
  abi: contract.abi,
  bytecode,
  account
});
console.log(`Deployment transaction: ${hash}`);

const receipt = await publicClient.waitForTransactionReceipt({ hash });
if (!receipt.contractAddress) {
  console.error('Deployment receipt did not include a contract address.');
  process.exit(1);
}

const deployment = {
  chainId: 31337,
  name: 'Counter',
  address: receipt.contractAddress,
  transactionHash: hash,
  deployedAt: new Date().toISOString()
};

const outPath = path.join(root, 'src', 'blockchain', 'deployments', 'local.json');
fs.writeFileSync(outPath, `${JSON.stringify(deployment, null, 2)}\n`);
console.log(`Counter deployed at ${receipt.contractAddress}`);
console.log(`Wrote deployment metadata to ${path.relative(root, outPath)}`);
