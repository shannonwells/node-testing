import { options } from '@frequency-chain/api-augment';
import {ApiPromise, HttpProvider, WsProvider} from "@polkadot/api";
import {encodeAddress} from "@polkadot/keyring";
import {StorageKey, u32} from "@polkadot/types";
import {appendFile} from "node:fs";

const CENTS = 1000000n;
const DOLLARS = 100n * CENTS;

// mainnet
// const WEBSOCKET_URL = 'wss://0.rpc.frequency.xyz';
const WEBSOCKET_URL = 'https://frequency-polkadot.api.onfinality.io/rpc?apikey=896e8ccb-08f5-47a8-aba5-f3529988f78c'
const LAST_KEY_FILE= ''

// const WEBSOCKET_URL = 'wss://0.rpc.testnet.amplica.io'; // Testnet (paseo)
// const WEBSOCKET_URL = 'ws://127.0.0.1:9944'; // Localhost

const getApi = async () => {
  const api = await ApiPromise.create({
    provider: new HttpProvider(WEBSOCKET_URL),
    ...options,
  });
  await api.isReady;
  return api;
}

interface AccountInfo {
  account_id: string;
  free_balance: bigint;
  reserved_balance: bigint;
}

interface FrameSystemAccountInfo {
  nonce: u32;
  consumers: u32;
  providers: u32;
  sufficients: u32;
  data: AccountInfo;
}

const main = async () => {
  console.log("Connecting to the API...");
  const api = await getApi();

  let pageSize = 10;
  let result: AccountInfo[] = [];
  let last_key: string = "";
  let pages = 1;
  const enough = 1000; // limit number of pages

  while (true) {
    if (pages >= enough) break;
    let query = await api.query.system.account.entriesPaged({ args: [], pageSize, startKey: last_key });
    if (query.length == 0) {
      console.log("No accounts found.");
      break;
    }
    console.log("processing page ", pages);
    for (const [storageKey, value] of query) {
      const account_id = encodeAddress(storageKey.slice(-32));
      const userInfo: FrameSystemAccountInfo = value as unknown as FrameSystemAccountInfo;
      let free_balance = userInfo.data.free_balance;
      let reserved_balance = userInfo.data.reserved_balance;
      if (free_balance + reserved_balance > 1000000n*DOLLARS) {
        result.push({ account_id, free_balance, reserved_balance });
        console.log("found rich user", account_id, free_balance, reserved_balance);
      }
      last_key = storageKey.toString();
    }
    pages++;
    await new Promise(res => setTimeout(res, 500));
  }

  console.log(result);
}

main().then(result => {
  console.log("THE END");
}).finally(() => {
      process.exit(0)
});
