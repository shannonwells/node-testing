import * as rootStar from "@dsnp/sdk";
console.log({ rootStar });

// import * as coreStar from "@dsnp/sdk/core";
// console.log({ coreStar });
//
// import * as apub from "@dsnp/sdk/core/activityPub";
// console.log({ coreActivityPubStar: apub });
//
// import { activityPub } from "@dsnp/sdk/core";
// console.log({ coreDeconstructed: activityPub });
//
// import { getConfig } from "@dsnp/sdk";
// console.log({ rootDeconstructed: getConfig });
//
// import { validateReply } from "@dsnp/sdk/core/activityPub";
// console.log({ coreActivityPubDeconstructed: validateReply });

const main = async () => {
  const a = await Promise.resolve(true);
  console.log({a});
}

main();
