import { options } from '@frequency-chain/api-augment';
import { ApiPromise, WsProvider } from "@polkadot/api";
import { Keyring } from "@polkadot/keyring";
import { KeyringPair } from "@polkadot/keyring/types";
import { SubmittableExtrinsic } from '@polkadot/api/types';
import { ISubmittableResult } from '@polkadot/types/types';

// const WEBSOCKET_URL = 'wss://0.rpc.frequency.xyz'; // Mainnet
// const WEBSOCKET_URL = 'wss://0.rpc.testnet.amplica.io'; // Testnet (paseo)
const WEBSOCKET_URL = 'ws://127.0.0.1:9944'; // Localhost

const getApi = async () => {
  const api = await ApiPromise.create({
    provider: new WsProvider('ws://127.0.0.1:9944'),
    ...options,
  });
  await api.isReady;
  return api;
}

const sendAndWaitForComplete = async (tx: SubmittableExtrinsic<"promise", ISubmittableResult>, signer: KeyringPair, nonce?: number):
                                      Promise<ISubmittableResult> => new Promise((resolve, reject) => {
  tx.signAndSend(signer, { nonce }, (result) => {
    const status = result.status;
    if (status.isInBlock || status.isFinalized) resolve(result);
    if (status.isInvalid || status.isDropped || status.isRetracted || status.isUsurped || status.isDropped) {
      console.error(status.toHuman())
      reject(status.toHuman());
    }
  })
});

const getOrCreateAndStakeProvider = async (url: string, newName: string, api: ApiPromise): Promise<number> => {
  const wallet = new Keyring();
  const provider = wallet.createFromUri(url, undefined, "sr25519");

  const msaQuery =  await api.query.msa.publicKeyToMsaId(provider.address);
  let msa = 0;
  if (msaQuery.isSome) {
    msa = msaQuery.unwrap().toNumber();
    const providerQuery = await api.query.msa.providerToRegistryEntry(msa);
    if (providerQuery.isSome) { console.log("returning because there was a provider"); return msa }
  }

  // const accountInfo = await api.query.system.account(provider.address);
  // if (accountInfo.data.free < new BN(1000000)) { throw `balance too low? free: ${accountInfo.data.free.toHuman()}, frozen: ${accountInfo.data.reserved.toHuman()}`  }

  if (msa === 0 ) {
    let result = await sendAndWaitForComplete(api.tx.msa.create(), provider);
    if (result.isError) { throw "failed to create Msa" }
    msa = (await api.query.msa.publicKeyToMsaId(provider.address)).unwrap().toNumber()
  }
  let providerResult = await api.query.msa.providerToRegistryEntry(msa);
  if (providerResult.isNone) {
    let result = await sendAndWaitForComplete(api.tx.msa.createProvider(newName), provider);
    if (result.isError) {throw "failed to create Provider" }
  }

  let result = await sendAndWaitForComplete(api.tx.capacity.stake(msa, 2_500_000), provider);
  if (result.isError) {throw "failed to stake to Provider"   }
  return msa;
}

const boostProvider = async(booster: KeyringPair, target: number, api: ApiPromise): Promise<void> => {
  let result = await sendAndWaitForComplete(api.tx.capacity.providerBoost(target, 9999999n), booster);
  if (result.isError) { throw "failed to boost"; }
  return;
}


const main = async () => {
  console.log("Connecting to the API...");
  const api = await getApi();

  let msa = await getOrCreateAndStakeProvider("//Alice", "Allus", api);
  console.log(`MSA is ${msa}`);
  const wallet = new Keyring();
  const booster = wallet.createFromUri("//Bob", undefined, "sr25519");
  await boostProvider(booster, msa, api);
}

main()
