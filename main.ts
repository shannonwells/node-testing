import { options } from '@frequency-chain/api-augment';
import { ApiPromise, WsProvider } from "@polkadot/api";
import {AccountInfo, AccountInfoWithTripleRefCount} from "@polkadot/types/interfaces";

const WEBSOCKET_MAINNET_URL = 'wss://0.rpc.frequency.xyz'; // Mainnet
const WEBSOCKET_TESTNET_URL = 'wss://0.rpc.testnet.amplica.io'; // Testnet (paseo)
const WEBSOCKET_LOCALHOST_URL = 'ws://127.0.0.1:9944'; // Localhost

const getApi = async () => {
  const api = await ApiPromise.create({
    provider: new WsProvider(WEBSOCKET_MAINNET_URL),
    ...options,
  });
  await api.isReady;
  return api;
}

async function reservedAt(blockNumber, who: string, api: ApiPromise) {
    const hash = await api.rpc.chain.getBlockHash(blockNumber);
    let apiAt  = await api.at(hash);
    const account = await apiAt.query.system.account(who);
    return account.data.reserved.toBigInt();
}

async function findFirstReserved(low: bigint, high: bigint, who: string, api: ApiPromise) {
    let ans = 0n;
    while (low <= high) {
        const mid: bigint = low + (high - low)/2n;
        const val = await reservedAt(mid, who, api);

        if (val > 0n) {
            ans = mid;
            high = mid - 1n;
        } else {
            low = mid + 1n;
        }
    }
    return ans;
}

const main = async () => {
  console.log("Connecting to the API...");
  const api = await getApi();
    const who = 'f6arT3TiDrRAWbYcxmQrS2auUPuWbtDw5ud7z3Kibm15nHZyP';
    const [account, reserves, holds, freezes, multisigs, publicProps] = await Promise.all([
        api.query.system.account(who),
        api.query.balances.reserves ? api.query.balances.reserves(who) : null,
        api.query.balances.holds ? api.query.balances.holds(who) : null,
        api.query.balances.freezes ? api.query.balances.freezes(who) : null,
        api.query.multisig.multisigs.entries(),
        api.query.democracy.publicProps()
    ]);

    console.log('ACCOUNT', account.toHuman());
    console.log('has namedReserves =', !!api.query.balances.namedReserves);

    if (api.query.balances.reserves) {
        const key = api.query.balances.reserves.key(who);
        console.log('balances.reserves key', key);
        console.log('balances.reserves raw', await api.rpc.state.getStorage(key));
    }

    if (api.query.balances.namedReserves) {
        const key = api.query.balances.namedReserves.key(who);
        console.log('balances.namedReserves key', key);
        console.log('balances.namedReserves raw', await api.rpc.state.getStorage(key));
    }

    if (api.query.balances.holds) {
        const key = api.query.balances.holds.key(who);
        console.log('balances.holds key', key);
        console.log('balances.holds raw', await api.rpc.state.getStorage(key));
    }

    if (api.query.balances.locks){
        const key = api.query.balances.locks.key(who);
        console.log('balances.locks key', key);
        console.log('balances.locks raw', await api.rpc.state.getStorage(key));
    }

    console.log(
        'MULTISIGS_FOR_ACCOUNT',
        multisigs
            .filter(([key]) => key.args[0].toString() === who)
            .map(([key, value]) => ({
                key: key.args.map((a) => a.toString()),
                value: value.toHuman()
            }))
    );

    for (const [index] of publicProps) {
        const dep = await api.query.democracy.depositOf(index);
        const human = dep.toHuman();
        if (JSON.stringify(human).includes(who)) {
            console.log('DEMOCRACY_DEPOSIT_MATCH', index.toString(), human);
        }
    }

    const currentBlock: bigint  = (await api.query.system.number()).toBigInt();
    const firstReservedAt = await findFirstReserved(8000000n, currentBlock, who, api);
    console.log('FIRST_RESERVED_AT', firstReservedAt);
}


main().then()
    .catch(e => {
        console.error('Error occurred:', e);
    })
    .finally(() => {
    console.log('Done');
    process.exit(0)
});
