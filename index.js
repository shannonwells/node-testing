// const parquet = require("@dsnp/parquetjs");
// const Web3 = require("web3");
// const web3 = new Web3("https://ropsten.infura.io/v3/undefined");
// const msgSerialized = "contentHash0x67890fromAddress0x12345urihttps://www.projectliberty.io/";
// const sig = "0x60548fc39c248a6cbcf085854238c6cf66d44ab16a64faace38bf3f03f42400f4b0cf86049606203f0334cdc0118d4b09244881dd22d3722e618648469defcc71c"
// const result = web3.eth.accounts.recover(msgSerialized, sig)
// console.log({ parquet });


const sdk = require("@dsnp/sdk");
const ethers = require("ethers");

const main = async () => {
  const provider = new ethers.providers.JsonRpcProvider("https://qa-chain.liberti.social");
  // const provider = new ethers.providers.JsonRpcProvider("https://dev-chain.liberti.social/0b85782C5AC5fd2e42c701203421DaEf9269e51E");
  const signer = new ethers.Wallet("0x1b4462199e0bc852d86f1cf424ea8cb877f269e0ea57e0ab59362b64d0a3b3a0", provider);
  console.log(signer);
  sdk.setConfig({
    provider,
    signer,
  });
  const result = await sdk.availabilityFilter(["exists", "notexists"]);
  console.log({result});
  // const account = await sdk.createRegistration(signer.address, "exists");
  // console.log({account});
}

main();
