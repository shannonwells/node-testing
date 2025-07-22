// Auto-generated via `yarn polkadot-types-from-chain`, do not edit
/* eslint-disable */

// import type lookup before we augment - in some environments
// this is required to allow for ambient/previous definitions
import '@polkadot/api-base/types/submittable';

import type { ApiTypes, AugmentedSubmittable, SubmittableExtrinsic, SubmittableExtrinsicFunction } from '@polkadot/api-base/types';
import type { Bytes, Compact, Null, Option, U8aFixed, Vec, bool, u128, u16, u32, u64, u8 } from '@polkadot/types-codec';
import type { IMethod, ITuple } from '@polkadot/types-codec/types';
import type { AccountId32, Call, H256, MultiAddress } from '@polkadot/types/interfaces/runtime';

export type __AugmentedSubmittable = AugmentedSubmittable<() => unknown>;
export type __SubmittableExtrinsic<ApiType extends ApiTypes> = SubmittableExtrinsic<ApiType>;
export type __SubmittableExtrinsicFunction<ApiType extends ApiTypes> = SubmittableExtrinsicFunction<ApiType>;

declare module '@polkadot/api-base/types/submittable' {
  interface AugmentedSubmittables<ApiType extends ApiTypes> {
    balances: {
      burn: AugmentedSubmittable<(value: Compact<u128>, keepAlive: bool) => SubmittableExtrinsic<ApiType>, [Compact<u128>, bool]>;
      forceAdjustTotalIssuance: AugmentedSubmittable<(direction: PalletBalancesAdjustmentDirection, delta: Compact<u128>) => SubmittableExtrinsic<ApiType>, [PalletBalancesAdjustmentDirection, Compact<u128>]>;
      forceSetBalance: AugmentedSubmittable<(who: MultiAddress, newFree: Compact<u128>) => SubmittableExtrinsic<ApiType>, [MultiAddress, Compact<u128>]>;
      forceTransfer: AugmentedSubmittable<(source: MultiAddress, dest: MultiAddress, value: Compact<u128>) => SubmittableExtrinsic<ApiType>, [MultiAddress, MultiAddress, Compact<u128>]>;
      forceUnreserve: AugmentedSubmittable<(who: MultiAddress, amount: u128) => SubmittableExtrinsic<ApiType>, [MultiAddress, u128]>;
      transferAll: AugmentedSubmittable<(dest: MultiAddress, keepAlive: bool) => SubmittableExtrinsic<ApiType>, [MultiAddress, bool]>;
      transferAllowDeath: AugmentedSubmittable<(dest: MultiAddress, value: Compact<u128>) => SubmittableExtrinsic<ApiType>, [MultiAddress, Compact<u128>]>;
      transferKeepAlive: AugmentedSubmittable<(dest: MultiAddress, value: Compact<u128>) => SubmittableExtrinsic<ApiType>, [MultiAddress, Compact<u128>]>;
      upgradeAccounts: AugmentedSubmittable<(who: Vec<AccountId32>) => SubmittableExtrinsic<ApiType>, [Vec<AccountId32>]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    capacity: {
      changeStakingTarget: AugmentedSubmittable<(from: u64, to: u64, amount: u128) => SubmittableExtrinsic<ApiType>, [u64, u64, u128]>;
      claimStakingRewards: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      providerBoost: AugmentedSubmittable<(target: u64, amount: u128) => SubmittableExtrinsic<ApiType>, [u64, u128]>;
      setEpochLength: AugmentedSubmittable<(length: u32) => SubmittableExtrinsic<ApiType>, [u32]>;
      stake: AugmentedSubmittable<(target: u64, amount: u128) => SubmittableExtrinsic<ApiType>, [u64, u128]>;
      unstake: AugmentedSubmittable<(target: u64, requestedAmount: u128) => SubmittableExtrinsic<ApiType>, [u64, u128]>;
      withdrawUnstaked: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    collatorSelection: {
      addInvulnerable: AugmentedSubmittable<(who: AccountId32 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [AccountId32]>;
      leaveIntent: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      registerAsCandidate: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      removeInvulnerable: AugmentedSubmittable<(who: AccountId32 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [AccountId32]>;
      setCandidacyBond: AugmentedSubmittable<(bond: u128) => SubmittableExtrinsic<ApiType>, [u128]>;
      setDesiredCandidates: AugmentedSubmittable<(max: u32) => SubmittableExtrinsic<ApiType>, [u32]>;
      setInvulnerables: AugmentedSubmittable<(updated: Vec<AccountId32>) => SubmittableExtrinsic<ApiType>, [Vec<AccountId32>]>;
      takeCandidateSlot: AugmentedSubmittable<(deposit: u128, target: AccountId32 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [u128, AccountId32]>;
      updateBond: AugmentedSubmittable<(newDeposit: u128) => SubmittableExtrinsic<ApiType>, [u128]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    council: {
      close: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array, index: Compact<u32>, proposalWeightBound: SpWeightsWeightV2Weight, lengthBound: Compact<u32>) => SubmittableExtrinsic<ApiType>, [H256, Compact<u32>, SpWeightsWeightV2Weight, Compact<u32>]>;
      disapproveProposal: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      execute: AugmentedSubmittable<(proposal: Call | IMethod | string | Uint8Array, lengthBound: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Call, Compact<u32>]>;
      kill: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      propose: AugmentedSubmittable<(threshold: Compact<u32>, proposal: Call | IMethod | string | Uint8Array, lengthBound: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>, Call, Compact<u32>]>;
      releaseProposalCost: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      setMembers: AugmentedSubmittable<(newMembers: Vec<AccountId32>, prime: Option<AccountId32>, oldCount: u32) => SubmittableExtrinsic<ApiType>, [Vec<AccountId32>, Option<AccountId32>, u32]>;
      vote: AugmentedSubmittable<(proposal: H256 | string | Uint8Array, index: Compact<u32>, approve: bool) => SubmittableExtrinsic<ApiType>, [H256, Compact<u32>, bool]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    democracy: {
      blacklist: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array, maybeRefIndex: Option<u32>) => SubmittableExtrinsic<ApiType>, [H256, Option<u32>]>;
      cancelProposal: AugmentedSubmittable<(propIndex: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>]>;
      cancelReferendum: AugmentedSubmittable<(refIndex: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>]>;
      clearPublicProposals: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      delegate: AugmentedSubmittable<(to: MultiAddress, conviction: PalletDemocracyConviction, balance: u128) => SubmittableExtrinsic<ApiType>, [MultiAddress, PalletDemocracyConviction, u128]>;
      emergencyCancel: AugmentedSubmittable<(refIndex: u32) => SubmittableExtrinsic<ApiType>, [u32]>;
      externalPropose: AugmentedSubmittable<(proposal: FrameSupportPreimagesBounded) => SubmittableExtrinsic<ApiType>, [FrameSupportPreimagesBounded]>;
      externalProposeDefault: AugmentedSubmittable<(proposal: FrameSupportPreimagesBounded) => SubmittableExtrinsic<ApiType>, [FrameSupportPreimagesBounded]>;
      externalProposeMajority: AugmentedSubmittable<(proposal: FrameSupportPreimagesBounded) => SubmittableExtrinsic<ApiType>, [FrameSupportPreimagesBounded]>;
      fastTrack: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array, votingPeriod: u32, delay: u32) => SubmittableExtrinsic<ApiType>, [H256, u32, u32]>;
      propose: AugmentedSubmittable<(proposal: FrameSupportPreimagesBounded, value: Compact<u128>) => SubmittableExtrinsic<ApiType>, [FrameSupportPreimagesBounded, Compact<u128>]>;
      removeOtherVote: AugmentedSubmittable<(target: MultiAddress, index: u32) => SubmittableExtrinsic<ApiType>, [MultiAddress, u32]>;
      removeVote: AugmentedSubmittable<(index: u32) => SubmittableExtrinsic<ApiType>, [u32]>;
      second: AugmentedSubmittable<(proposal: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>]>;
      setMetadata: AugmentedSubmittable<(owner: PalletDemocracyMetadataOwner, maybeHash: Option<H256>) => SubmittableExtrinsic<ApiType>, [PalletDemocracyMetadataOwner, Option<H256>]>;
      undelegate: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      unlock: AugmentedSubmittable<(target: MultiAddress) => SubmittableExtrinsic<ApiType>, [MultiAddress]>;
      vetoExternal: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      vote: AugmentedSubmittable<(refIndex: Compact<u32>, vote: PalletDemocracyVoteAccountVote) => SubmittableExtrinsic<ApiType>, [Compact<u32>, PalletDemocracyVoteAccountVote]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    frequencyTxPayment: {
      payWithCapacity: AugmentedSubmittable<(call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Call]>;
      payWithCapacityBatchAll: AugmentedSubmittable<(calls: Vec<Call>) => SubmittableExtrinsic<ApiType>, [Vec<Call>]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    handles: {
      changeHandle: AugmentedSubmittable<(msaOwnerKey: AccountId32 | string | Uint8Array, proof: SpRuntimeMultiSignature, payload: CommonPrimitivesHandlesClaimHandlePayload) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, CommonPrimitivesHandlesClaimHandlePayload]>;
      claimHandle: AugmentedSubmittable<(msaOwnerKey: AccountId32 | string | Uint8Array, proof: SpRuntimeMultiSignature, payload: CommonPrimitivesHandlesClaimHandlePayload) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, CommonPrimitivesHandlesClaimHandlePayload]>;
      retireHandle: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    messages: {
      addIpfsMessage: AugmentedSubmittable<(schemaId: Compact<u16>, cid: Bytes | string | Uint8Array, payloadLength: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u16>, Bytes, Compact<u32>]>;
      addOnchainMessage: AugmentedSubmittable<(onBehalfOf: Option<u64>, schemaId: Compact<u16>, payload: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Option<u64>, Compact<u16>, Bytes]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    msa: {
      addPublicKeyToMsa: AugmentedSubmittable<(msaOwnerPublicKey: AccountId32 | string | Uint8Array, msaOwnerProof: SpRuntimeMultiSignature, newKeyOwnerProof: SpRuntimeMultiSignature, addKeyPayload: PalletMsaAddKeyData) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, SpRuntimeMultiSignature, PalletMsaAddKeyData]>;
      addRecoveryCommitment: AugmentedSubmittable<(msaOwnerKey: AccountId32 | string | Uint8Array, proof: SpRuntimeMultiSignature, payload: PalletMsaRecoveryCommitmentPayload) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, PalletMsaRecoveryCommitmentPayload]>;
      approveRecoveryProvider: AugmentedSubmittable<(providerKey: AccountId32 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [AccountId32]>;
      create: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      createProvider: AugmentedSubmittable<(providerName: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      createProviderViaGovernance: AugmentedSubmittable<(providerKey: AccountId32 | string | Uint8Array, providerName: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [AccountId32, Bytes]>;
      createSponsoredAccountWithDelegation: AugmentedSubmittable<(delegatorKey: AccountId32 | string | Uint8Array, proof: SpRuntimeMultiSignature, addProviderPayload: PalletMsaAddProvider) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, PalletMsaAddProvider]>;
      deleteMsaPublicKey: AugmentedSubmittable<(publicKeyToDelete: AccountId32 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [AccountId32]>;
      grantDelegation: AugmentedSubmittable<(delegatorKey: AccountId32 | string | Uint8Array, proof: SpRuntimeMultiSignature, addProviderPayload: PalletMsaAddProvider) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, PalletMsaAddProvider]>;
      proposeToBeProvider: AugmentedSubmittable<(providerName: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      reindexOffchain: AugmentedSubmittable<(event: PalletMsaOffchainStorageOffchainReplayEvent) => SubmittableExtrinsic<ApiType>, [PalletMsaOffchainStorageOffchainReplayEvent]>;
      removeRecoveryProvider: AugmentedSubmittable<(provider: u64) => SubmittableExtrinsic<ApiType>, [u64]>;
      retireMsa: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      revokeDelegationByDelegator: AugmentedSubmittable<(providerMsaId: Compact<u64>) => SubmittableExtrinsic<ApiType>, [Compact<u64>]>;
      revokeDelegationByProvider: AugmentedSubmittable<(delegator: Compact<u64>) => SubmittableExtrinsic<ApiType>, [Compact<u64>]>;
      withdrawTokens: AugmentedSubmittable<(msaOwnerPublicKey: AccountId32 | string | Uint8Array, msaOwnerProof: SpRuntimeMultiSignature, authorizationPayload: PalletMsaAuthorizedKeyData) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, PalletMsaAuthorizedKeyData]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    multisig: {
      approveAsMulti: AugmentedSubmittable<(threshold: u16, otherSignatories: Vec<AccountId32>, maybeTimepoint: Option<PalletMultisigTimepoint>, callHash: U8aFixed | string | Uint8Array, maxWeight: SpWeightsWeightV2Weight) => SubmittableExtrinsic<ApiType>, [u16, Vec<AccountId32>, Option<PalletMultisigTimepoint>, U8aFixed, SpWeightsWeightV2Weight]>;
      asMulti: AugmentedSubmittable<(threshold: u16, otherSignatories: Vec<AccountId32>, maybeTimepoint: Option<PalletMultisigTimepoint>, call: Call | IMethod | string | Uint8Array, maxWeight: SpWeightsWeightV2Weight) => SubmittableExtrinsic<ApiType>, [u16, Vec<AccountId32>, Option<PalletMultisigTimepoint>, Call, SpWeightsWeightV2Weight]>;
      asMultiThreshold1: AugmentedSubmittable<(otherSignatories: Vec<AccountId32>, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Vec<AccountId32>, Call]>;
      cancelAsMulti: AugmentedSubmittable<(threshold: u16, otherSignatories: Vec<AccountId32>, timepoint: PalletMultisigTimepoint, callHash: U8aFixed | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [u16, Vec<AccountId32>, PalletMultisigTimepoint, U8aFixed]>;
      pokeDeposit: AugmentedSubmittable<(threshold: u16, otherSignatories: Vec<AccountId32>, callHash: U8aFixed | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [u16, Vec<AccountId32>, U8aFixed]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    parachainSystem: {
      setValidationData: AugmentedSubmittable<(data: CumulusPrimitivesParachainInherentParachainInherentData) => SubmittableExtrinsic<ApiType>, [CumulusPrimitivesParachainInherentParachainInherentData]>;
      sudoSendUpwardMessage: AugmentedSubmittable<(message: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    passkey: {
      proxy: AugmentedSubmittable<(payload: PalletPasskeyPasskeyPayload) => SubmittableExtrinsic<ApiType>, [PalletPasskeyPasskeyPayload]>;
      proxyV2: AugmentedSubmittable<(payload: PalletPasskeyPasskeyPayloadV2) => SubmittableExtrinsic<ApiType>, [PalletPasskeyPasskeyPayloadV2]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    preimage: {
      ensureUpdated: AugmentedSubmittable<(hashes: Vec<H256>) => SubmittableExtrinsic<ApiType>, [Vec<H256>]>;
      notePreimage: AugmentedSubmittable<(bytes: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      requestPreimage: AugmentedSubmittable<(hash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      unnotePreimage: AugmentedSubmittable<(hash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      unrequestPreimage: AugmentedSubmittable<(hash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    proxy: {
      addProxy: AugmentedSubmittable<(delegate: MultiAddress, proxyType: CommonRuntimeProxyProxyType, delay: u32) => SubmittableExtrinsic<ApiType>, [MultiAddress, CommonRuntimeProxyProxyType, u32]>;
      announce: AugmentedSubmittable<(real: MultiAddress, callHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [MultiAddress, H256]>;
      createPure: AugmentedSubmittable<(proxyType: CommonRuntimeProxyProxyType, delay: u32, index: u16) => SubmittableExtrinsic<ApiType>, [CommonRuntimeProxyProxyType, u32, u16]>;
      killPure: AugmentedSubmittable<(spawner: MultiAddress, proxyType: CommonRuntimeProxyProxyType, index: u16, height: Compact<u32>, extIndex: Compact<u32>) => SubmittableExtrinsic<ApiType>, [MultiAddress, CommonRuntimeProxyProxyType, u16, Compact<u32>, Compact<u32>]>;
      pokeDeposit: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      proxy: AugmentedSubmittable<(real: MultiAddress, forceProxyType: Option<CommonRuntimeProxyProxyType>, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [MultiAddress, Option<CommonRuntimeProxyProxyType>, Call]>;
      proxyAnnounced: AugmentedSubmittable<(delegate: MultiAddress, real: MultiAddress, forceProxyType: Option<CommonRuntimeProxyProxyType>, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [MultiAddress, MultiAddress, Option<CommonRuntimeProxyProxyType>, Call]>;
      rejectAnnouncement: AugmentedSubmittable<(delegate: MultiAddress, callHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [MultiAddress, H256]>;
      removeAnnouncement: AugmentedSubmittable<(real: MultiAddress, callHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [MultiAddress, H256]>;
      removeProxies: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      removeProxy: AugmentedSubmittable<(delegate: MultiAddress, proxyType: CommonRuntimeProxyProxyType, delay: u32) => SubmittableExtrinsic<ApiType>, [MultiAddress, CommonRuntimeProxyProxyType, u32]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    scheduler: {
      cancel: AugmentedSubmittable<(when: u32, index: u32) => SubmittableExtrinsic<ApiType>, [u32, u32]>;
      cancelNamed: AugmentedSubmittable<(id: U8aFixed | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [U8aFixed]>;
      cancelRetry: AugmentedSubmittable<(task: ITuple<[u32, u32]>) => SubmittableExtrinsic<ApiType>, [ITuple<[u32, u32]>]>;
      cancelRetryNamed: AugmentedSubmittable<(id: U8aFixed | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [U8aFixed]>;
      schedule: AugmentedSubmittable<(when: u32, maybePeriodic: Option<ITuple<[u32, u32]>>, priority: u8, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [u32, Option<ITuple<[u32, u32]>>, u8, Call]>;
      scheduleAfter: AugmentedSubmittable<(after: u32, maybePeriodic: Option<ITuple<[u32, u32]>>, priority: u8, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [u32, Option<ITuple<[u32, u32]>>, u8, Call]>;
      scheduleNamed: AugmentedSubmittable<(id: U8aFixed | string | Uint8Array, when: u32, maybePeriodic: Option<ITuple<[u32, u32]>>, priority: u8, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [U8aFixed, u32, Option<ITuple<[u32, u32]>>, u8, Call]>;
      scheduleNamedAfter: AugmentedSubmittable<(id: U8aFixed | string | Uint8Array, after: u32, maybePeriodic: Option<ITuple<[u32, u32]>>, priority: u8, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [U8aFixed, u32, Option<ITuple<[u32, u32]>>, u8, Call]>;
      setRetry: AugmentedSubmittable<(task: ITuple<[u32, u32]>, retries: u8, period: u32) => SubmittableExtrinsic<ApiType>, [ITuple<[u32, u32]>, u8, u32]>;
      setRetryNamed: AugmentedSubmittable<(id: U8aFixed | string | Uint8Array, retries: u8, period: u32) => SubmittableExtrinsic<ApiType>, [U8aFixed, u8, u32]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    schemas: {
      createSchemaNameViaGovernance: AugmentedSubmittable<(schemaId: u16, schemaName: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [u16, Bytes]>;
      createSchemaV3: AugmentedSubmittable<(model: Bytes | string | Uint8Array, modelType: CommonPrimitivesSchemaModelType, payloadLocation: CommonPrimitivesSchemaPayloadLocation, settings: Vec<CommonPrimitivesSchemaSchemaSetting>, schemaName: Option<Bytes>) => SubmittableExtrinsic<ApiType>, [Bytes, CommonPrimitivesSchemaModelType, CommonPrimitivesSchemaPayloadLocation, Vec<CommonPrimitivesSchemaSchemaSetting>, Option<Bytes>]>;
      createSchemaViaGovernanceV2: AugmentedSubmittable<(creatorKey: AccountId32 | string | Uint8Array, model: Bytes | string | Uint8Array, modelType: CommonPrimitivesSchemaModelType, payloadLocation: CommonPrimitivesSchemaPayloadLocation, settings: Vec<CommonPrimitivesSchemaSchemaSetting>, schemaName: Option<Bytes>) => SubmittableExtrinsic<ApiType>, [AccountId32, Bytes, CommonPrimitivesSchemaModelType, CommonPrimitivesSchemaPayloadLocation, Vec<CommonPrimitivesSchemaSchemaSetting>, Option<Bytes>]>;
      proposeToCreateSchemaName: AugmentedSubmittable<(schemaId: u16, schemaName: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [u16, Bytes]>;
      proposeToCreateSchemaV2: AugmentedSubmittable<(model: Bytes | string | Uint8Array, modelType: CommonPrimitivesSchemaModelType, payloadLocation: CommonPrimitivesSchemaPayloadLocation, settings: Vec<CommonPrimitivesSchemaSchemaSetting>, schemaName: Option<Bytes>) => SubmittableExtrinsic<ApiType>, [Bytes, CommonPrimitivesSchemaModelType, CommonPrimitivesSchemaPayloadLocation, Vec<CommonPrimitivesSchemaSchemaSetting>, Option<Bytes>]>;
      setMaxSchemaModelBytes: AugmentedSubmittable<(maxSize: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    session: {
      purgeKeys: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      setKeys: AugmentedSubmittable<(keys: FrequencyRuntimeSessionKeys, proof: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [FrequencyRuntimeSessionKeys, Bytes]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    statefulStorage: {
      applyItemActions: AugmentedSubmittable<(stateOwnerMsaId: Compact<u64>, schemaId: Compact<u16>, targetHash: Compact<u32>, actions: Vec<PalletStatefulStorageItemAction>) => SubmittableExtrinsic<ApiType>, [Compact<u64>, Compact<u16>, Compact<u32>, Vec<PalletStatefulStorageItemAction>]>;
      applyItemActionsWithSignatureV2: AugmentedSubmittable<(delegatorKey: AccountId32 | string | Uint8Array, proof: SpRuntimeMultiSignature, payload: PalletStatefulStorageItemizedSignaturePayloadV2) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, PalletStatefulStorageItemizedSignaturePayloadV2]>;
      deletePage: AugmentedSubmittable<(stateOwnerMsaId: Compact<u64>, schemaId: Compact<u16>, pageId: Compact<u16>, targetHash: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u64>, Compact<u16>, Compact<u16>, Compact<u32>]>;
      deletePageWithSignatureV2: AugmentedSubmittable<(delegatorKey: AccountId32 | string | Uint8Array, proof: SpRuntimeMultiSignature, payload: PalletStatefulStoragePaginatedDeleteSignaturePayloadV2) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, PalletStatefulStoragePaginatedDeleteSignaturePayloadV2]>;
      upsertPage: AugmentedSubmittable<(stateOwnerMsaId: Compact<u64>, schemaId: Compact<u16>, pageId: Compact<u16>, targetHash: Compact<u32>, payload: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Compact<u64>, Compact<u16>, Compact<u16>, Compact<u32>, Bytes]>;
      upsertPageWithSignatureV2: AugmentedSubmittable<(delegatorKey: AccountId32 | string | Uint8Array, proof: SpRuntimeMultiSignature, payload: PalletStatefulStoragePaginatedUpsertSignaturePayloadV2) => SubmittableExtrinsic<ApiType>, [AccountId32, SpRuntimeMultiSignature, PalletStatefulStoragePaginatedUpsertSignaturePayloadV2]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    system: {
      applyAuthorizedUpgrade: AugmentedSubmittable<(code: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      authorizeUpgrade: AugmentedSubmittable<(codeHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      authorizeUpgradeWithoutChecks: AugmentedSubmittable<(codeHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      killPrefix: AugmentedSubmittable<(prefix: Bytes | string | Uint8Array, subkeys: u32) => SubmittableExtrinsic<ApiType>, [Bytes, u32]>;
      killStorage: AugmentedSubmittable<(keys: Vec<Bytes>) => SubmittableExtrinsic<ApiType>, [Vec<Bytes>]>;
      remark: AugmentedSubmittable<(remark: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      remarkWithEvent: AugmentedSubmittable<(remark: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      setCode: AugmentedSubmittable<(code: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      setCodeWithoutChecks: AugmentedSubmittable<(code: Bytes | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Bytes]>;
      setHeapPages: AugmentedSubmittable<(pages: u64) => SubmittableExtrinsic<ApiType>, [u64]>;
      setStorage: AugmentedSubmittable<(items: Vec<ITuple<[Bytes, Bytes]>>) => SubmittableExtrinsic<ApiType>, [Vec<ITuple<[Bytes, Bytes]>>]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    technicalCommittee: {
      close: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array, index: Compact<u32>, proposalWeightBound: SpWeightsWeightV2Weight, lengthBound: Compact<u32>) => SubmittableExtrinsic<ApiType>, [H256, Compact<u32>, SpWeightsWeightV2Weight, Compact<u32>]>;
      disapproveProposal: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      execute: AugmentedSubmittable<(proposal: Call | IMethod | string | Uint8Array, lengthBound: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Call, Compact<u32>]>;
      kill: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      propose: AugmentedSubmittable<(threshold: Compact<u32>, proposal: Call | IMethod | string | Uint8Array, lengthBound: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>, Call, Compact<u32>]>;
      releaseProposalCost: AugmentedSubmittable<(proposalHash: H256 | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [H256]>;
      setMembers: AugmentedSubmittable<(newMembers: Vec<AccountId32>, prime: Option<AccountId32>, oldCount: u32) => SubmittableExtrinsic<ApiType>, [Vec<AccountId32>, Option<AccountId32>, u32]>;
      vote: AugmentedSubmittable<(proposal: H256 | string | Uint8Array, index: Compact<u32>, approve: bool) => SubmittableExtrinsic<ApiType>, [H256, Compact<u32>, bool]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    timeRelease: {
      cancelScheduledNamedTransfer: AugmentedSubmittable<(id: U8aFixed | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [U8aFixed]>;
      claim: AugmentedSubmittable<() => SubmittableExtrinsic<ApiType>, []>;
      claimFor: AugmentedSubmittable<(dest: MultiAddress) => SubmittableExtrinsic<ApiType>, [MultiAddress]>;
      executeScheduledNamedTransfer: AugmentedSubmittable<(id: U8aFixed | string | Uint8Array, dest: MultiAddress, schedule: PalletTimeReleaseReleaseSchedule) => SubmittableExtrinsic<ApiType>, [U8aFixed, MultiAddress, PalletTimeReleaseReleaseSchedule]>;
      scheduleNamedTransfer: AugmentedSubmittable<(id: U8aFixed | string | Uint8Array, dest: MultiAddress, schedule: PalletTimeReleaseReleaseSchedule, when: u32) => SubmittableExtrinsic<ApiType>, [U8aFixed, MultiAddress, PalletTimeReleaseReleaseSchedule, u32]>;
      transfer: AugmentedSubmittable<(dest: MultiAddress, schedule: PalletTimeReleaseReleaseSchedule) => SubmittableExtrinsic<ApiType>, [MultiAddress, PalletTimeReleaseReleaseSchedule]>;
      updateReleaseSchedules: AugmentedSubmittable<(who: MultiAddress, releaseSchedules: Vec<PalletTimeReleaseReleaseSchedule>) => SubmittableExtrinsic<ApiType>, [MultiAddress, Vec<PalletTimeReleaseReleaseSchedule>]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    timestamp: {
      set: AugmentedSubmittable<(now: Compact<u64>) => SubmittableExtrinsic<ApiType>, [Compact<u64>]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    treasury: {
      approveProposal: AugmentedSubmittable<(proposalId: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>]>;
      checkStatus: AugmentedSubmittable<(index: u32) => SubmittableExtrinsic<ApiType>, [u32]>;
      payout: AugmentedSubmittable<(index: u32) => SubmittableExtrinsic<ApiType>, [u32]>;
      proposeSpend: AugmentedSubmittable<(value: Compact<u128>, beneficiary: MultiAddress) => SubmittableExtrinsic<ApiType>, [Compact<u128>, MultiAddress]>;
      rejectProposal: AugmentedSubmittable<(proposalId: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>]>;
      removeApproval: AugmentedSubmittable<(proposalId: Compact<u32>) => SubmittableExtrinsic<ApiType>, [Compact<u32>]>;
      spend: AugmentedSubmittable<(assetKind: Null, amount: Compact<u128>, beneficiary: AccountId32 | string | Uint8Array, validFrom: Option<u32>) => SubmittableExtrinsic<ApiType>, [Null, Compact<u128>, AccountId32, Option<u32>]>;
      spendLocal: AugmentedSubmittable<(amount: Compact<u128>, beneficiary: MultiAddress) => SubmittableExtrinsic<ApiType>, [Compact<u128>, MultiAddress]>;
      voidSpend: AugmentedSubmittable<(index: u32) => SubmittableExtrinsic<ApiType>, [u32]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
    utility: {
      asDerivative: AugmentedSubmittable<(index: u16, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [u16, Call]>;
      batch: AugmentedSubmittable<(calls: Vec<Call>) => SubmittableExtrinsic<ApiType>, [Vec<Call>]>;
      batchAll: AugmentedSubmittable<(calls: Vec<Call>) => SubmittableExtrinsic<ApiType>, [Vec<Call>]>;
      dispatchAs: AugmentedSubmittable<(asOrigin: FrequencyRuntimeOriginCaller, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [FrequencyRuntimeOriginCaller, Call]>;
      dispatchAsFallible: AugmentedSubmittable<(asOrigin: FrequencyRuntimeOriginCaller, call: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [FrequencyRuntimeOriginCaller, Call]>;
      forceBatch: AugmentedSubmittable<(calls: Vec<Call>) => SubmittableExtrinsic<ApiType>, [Vec<Call>]>;
      ifElse: AugmentedSubmittable<(main: Call | IMethod | string | Uint8Array, fallback: Call | IMethod | string | Uint8Array) => SubmittableExtrinsic<ApiType>, [Call, Call]>;
      withWeight: AugmentedSubmittable<(call: Call | IMethod | string | Uint8Array, weight: SpWeightsWeightV2Weight) => SubmittableExtrinsic<ApiType>, [Call, SpWeightsWeightV2Weight]>;
      /**
       * Generic tx
       **/
      [key: string]: SubmittableExtrinsicFunction<ApiType>;
    };
  } // AugmentedSubmittables
} // declare module
