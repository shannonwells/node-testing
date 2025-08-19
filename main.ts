import { options } from '@frequency-chain/api-augment';
import {ApiPromise, HttpProvider, WsProvider} from "@polkadot/api";
import {encodeAddress} from "@polkadot/keyring";
import { u32} from "@polkadot/types";
import {existsSync, readFileSync, writeFileSync} from "node:fs";

const LAST_KEY_FILE = "./last-key.txt";
const CENTS = 1000000n;
const DOLLARS = 100n * CENTS;
const CHAIN_PREFIX=90;

// mainnet
const WEBSOCKET_URL = 'wss://0.rpc.frequency.xyz';
// const WEBSOCKET_URL = 'wss://0.rpc.testnet.amplica.io'; // Testnet (paseo)
//const WEBSOCKET_URL = 'ws://127.0.0.1:9944'; // Localhost

let lastKey = "";

// proposer: f6aJtyQ7W8MUcUPsKTamArfaBvidE6VieZMJ45KPnnok1EBDQ
// beneficiary: f6caU2sSoMVMjdVcsoTqeghBTt2P7rBd4KVidnbifGnxBTiE8

const getApi = async () => {
  const api = await ApiPromise.create({
    provider: new WsProvider(WEBSOCKET_URL),
    ...options,
  });
  await api.isReady;
  return api;
}

interface AccountInfo {
  account_id: string;
  free: bigint;
  reserved: bigint;
  frozen: bigint;
}

interface FrameSystemAccountInfo {
  nonce: u32;
  consumers: u32;
  providers: u32;
  sufficients: u32;
  data: AccountInfo;
}


// Define a signal handler
function signalHandler(signal) {
    console.info(`Received signal: ${signal}.  Writing last key: `);
    console.info(lastKey);
    setLastKey(lastKey);
    process.exit(0);
}

// Trap specific signals
process.on('SIGINT', () => signalHandler('SIGINT')); // Ctrl+C
process.on('SIGTERM', () => signalHandler('SIGTERM')); // Termination signal

const getLastKey = (): string => {
    if (existsSync(LAST_KEY_FILE)) {
        const lk = readFileSync(LAST_KEY_FILE, 'utf8').toString();
        return lk;
    }
    return "";
}

const setLastKey = (lk: string): void => {
    writeFileSync(LAST_KEY_FILE, lk);
}

const valueToHuman = (value: bigint): string => {
    let resultNums: string[] = [];
    const inDollars = Math.trunc(Number(value / DOLLARS));
    const dolStr = inDollars.toString(10);
    for (let i=dolStr.length; i>=0; i = i-3) {
        const firstIndex = i<3 ? 0 : i-3;
        let res = dolStr.slice(firstIndex, i);
        if (res.length) resultNums.push(res);
    }
    return resultNums.reverse().join('_')
}

const main = async () => {
  console.log("Connecting to the API...");
  const api = await getApi();

  let pageSize = 30;
  let result: AccountInfo[] = [];
  lastKey = getLastKey();
  let queries = 1;
  const enough = 1000; // limit number of queries

  console.info("Starting with lastKey=", lastKey);

  while (true) {
    if (queries >= enough) break;
    let query = await api.query.system.account.entriesPaged({ args: [], pageSize, startKey: lastKey });
    if (query.length == 0) {
      console.log("No accounts found.");
      break;
    }
    console.log("processing query ", queries);
    for (const [storageKey, value] of query) {
      const account_id = encodeAddress(storageKey.slice(-32), CHAIN_PREFIX);
      const userInfo: FrameSystemAccountInfo = value as unknown as FrameSystemAccountInfo;
      let free: bigint = userInfo.data.free;
      let reserved: bigint = userInfo.data.reserved;
      let frozen: bigint = userInfo.data.frozen;
      if (free + reserved > 5000000n*DOLLARS) {
        result.push({ account_id, free, reserved, frozen });
        console.log({account_id})
      }
      lastKey = storageKey.toString()
    }
    queries++;
    await new Promise(res => setTimeout(res, 1000));
  }
  await api.disconnect();
  setLastKey(lastKey);
  return result
}

main().then(result => {
    console.log({result})
  console.log("THE END");
}).finally(() => {
      process.exit(0)
});
