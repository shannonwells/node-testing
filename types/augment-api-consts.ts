// Auto-generated via `yarn polkadot-types-from-chain`, do not edit
/* eslint-disable */

// import type lookup before we augment - in some environments
// this is required to allow for ambient/previous definitions
import '@polkadot/api-base/types/consts';

import type { ApiTypes, AugmentedConst } from '@polkadot/api-base/types';
import type { Option, bool, u128, u16, u32, u64, u8 } from '@polkadot/types-codec';
import type { Codec } from '@polkadot/types-codec/types';
import type { AccountId32, Perbill, Permill } from '@polkadot/types/interfaces/runtime';

export type __AugmentedConst<ApiType extends ApiTypes> = AugmentedConst<ApiType>;

declare module '@polkadot/api-base/types/consts' {
  interface AugmentedConsts<ApiType extends ApiTypes> {
    aura: {
      slotDuration: u64 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    balances: {
      existentialDeposit: u128 & AugmentedConst<ApiType>;
      maxFreezes: u32 & AugmentedConst<ApiType>;
      maxLocks: u32 & AugmentedConst<ApiType>;
      maxReserves: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    capacity: {
      capacityPerToken: Perbill & AugmentedConst<ApiType>;
      eraLength: u32 & AugmentedConst<ApiType>;
      maxEpochLength: u32 & AugmentedConst<ApiType>;
      maxRetargetsPerRewardEra: u32 & AugmentedConst<ApiType>;
      maxUnlockingChunks: u32 & AugmentedConst<ApiType>;
      minimumStakingAmount: u128 & AugmentedConst<ApiType>;
      minimumTokenBalance: u128 & AugmentedConst<ApiType>;
      providerBoostHistoryLimit: u32 & AugmentedConst<ApiType>;
      rewardPercentCap: Permill & AugmentedConst<ApiType>;
      rewardPoolChunkLength: u32 & AugmentedConst<ApiType>;
      rewardPoolPerEra: u128 & AugmentedConst<ApiType>;
      unstakingThawPeriod: u16 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    collatorSelection: {
      kickThreshold: u32 & AugmentedConst<ApiType>;
      maxCandidates: u32 & AugmentedConst<ApiType>;
      maxInvulnerables: u32 & AugmentedConst<ApiType>;
      minEligibleCollators: u32 & AugmentedConst<ApiType>;
      potAccount: AccountId32 & AugmentedConst<ApiType>;
      potId: FrameSupportPalletId & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    council: {
      maxProposalWeight: SpWeightsWeightV2Weight & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    democracy: {
      cooloffPeriod: u32 & AugmentedConst<ApiType>;
      enactmentPeriod: u32 & AugmentedConst<ApiType>;
      fastTrackVotingPeriod: u32 & AugmentedConst<ApiType>;
      instantAllowed: bool & AugmentedConst<ApiType>;
      launchPeriod: u32 & AugmentedConst<ApiType>;
      maxBlacklisted: u32 & AugmentedConst<ApiType>;
      maxDeposits: u32 & AugmentedConst<ApiType>;
      maxProposals: u32 & AugmentedConst<ApiType>;
      maxVotes: u32 & AugmentedConst<ApiType>;
      minimumDeposit: u128 & AugmentedConst<ApiType>;
      voteLockingPeriod: u32 & AugmentedConst<ApiType>;
      votingPeriod: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    frequencyTxPayment: {
      maximumCapacityBatchLength: u8 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    handles: {
      handleSuffixMax: u16 & AugmentedConst<ApiType>;
      handleSuffixMin: u16 & AugmentedConst<ApiType>;
      mortalityWindowSize: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    messages: {
      messagesMaxPayloadSizeBytes: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    msa: {
      maxProviderNameSize: u32 & AugmentedConst<ApiType>;
      maxPublicKeysPerMsa: u8 & AugmentedConst<ApiType>;
      maxSchemaGrantsPerDelegation: u32 & AugmentedConst<ApiType>;
      maxSignaturesStored: Option<u32> & AugmentedConst<ApiType>;
      mortalityWindowSize: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    multisig: {
      depositBase: u128 & AugmentedConst<ApiType>;
      depositFactor: u128 & AugmentedConst<ApiType>;
      maxSignatories: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    parachainSystem: {
      selfParaId: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    proxy: {
      announcementDepositBase: u128 & AugmentedConst<ApiType>;
      announcementDepositFactor: u128 & AugmentedConst<ApiType>;
      maxPending: u32 & AugmentedConst<ApiType>;
      maxProxies: u32 & AugmentedConst<ApiType>;
      proxyDepositBase: u128 & AugmentedConst<ApiType>;
      proxyDepositFactor: u128 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    scheduler: {
      maximumWeight: SpWeightsWeightV2Weight & AugmentedConst<ApiType>;
      maxScheduledPerBlock: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    schemas: {
      maxSchemaRegistrations: u16 & AugmentedConst<ApiType>;
      maxSchemaSettingsPerSchema: u32 & AugmentedConst<ApiType>;
      minSchemaModelSizeBytes: u32 & AugmentedConst<ApiType>;
      schemaModelMaxBytesBoundedVecLimit: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    statefulStorage: {
      maxItemizedActionsCount: u32 & AugmentedConst<ApiType>;
      maxItemizedBlobSizeBytes: u32 & AugmentedConst<ApiType>;
      maxItemizedPageSizeBytes: u32 & AugmentedConst<ApiType>;
      maxPaginatedPageId: u16 & AugmentedConst<ApiType>;
      maxPaginatedPageSizeBytes: u32 & AugmentedConst<ApiType>;
      mortalityWindowSize: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    system: {
      blockHashCount: u32 & AugmentedConst<ApiType>;
      blockLength: FrameSystemLimitsBlockLength & AugmentedConst<ApiType>;
      blockWeights: FrameSystemLimitsBlockWeights & AugmentedConst<ApiType>;
      dbWeight: SpWeightsRuntimeDbWeight & AugmentedConst<ApiType>;
      ss58Prefix: u16 & AugmentedConst<ApiType>;
      version: SpVersionRuntimeVersion & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    technicalCommittee: {
      maxProposalWeight: SpWeightsWeightV2Weight & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    timeRelease: {
      minReleaseTransfer: u128 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    timestamp: {
      minimumPeriod: u64 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    transactionPayment: {
      operationalFeeMultiplier: u8 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    treasury: {
      burn: Permill & AugmentedConst<ApiType>;
      maxApprovals: u32 & AugmentedConst<ApiType>;
      palletId: FrameSupportPalletId & AugmentedConst<ApiType>;
      payoutPeriod: u32 & AugmentedConst<ApiType>;
      proposalBond: Permill & AugmentedConst<ApiType>;
      proposalBondMaximum: Option<u128> & AugmentedConst<ApiType>;
      proposalBondMinimum: u128 & AugmentedConst<ApiType>;
      spendPeriod: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
    utility: {
      batchedCallsLimit: u32 & AugmentedConst<ApiType>;
      /**
       * Generic const
       **/
      [key: string]: Codec;
    };
  } // AugmentedConsts
} // declare module
