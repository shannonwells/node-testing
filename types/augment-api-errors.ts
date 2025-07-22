// Auto-generated via `yarn polkadot-types-from-chain`, do not edit
/* eslint-disable */

// import type lookup before we augment - in some environments
// this is required to allow for ambient/previous definitions
import '@polkadot/api-base/types/errors';

import type { ApiTypes, AugmentedError } from '@polkadot/api-base/types';

export type __AugmentedError<ApiType extends ApiTypes> = AugmentedError<ApiType>;

declare module '@polkadot/api-base/types/errors' {
  interface AugmentedErrors<ApiType extends ApiTypes> {
    balances: {
      DeadAccount: AugmentedError<ApiType>;
      DeltaZero: AugmentedError<ApiType>;
      ExistentialDeposit: AugmentedError<ApiType>;
      ExistingVestingSchedule: AugmentedError<ApiType>;
      Expendability: AugmentedError<ApiType>;
      InsufficientBalance: AugmentedError<ApiType>;
      IssuanceDeactivated: AugmentedError<ApiType>;
      LiquidityRestrictions: AugmentedError<ApiType>;
      TooManyFreezes: AugmentedError<ApiType>;
      TooManyHolds: AugmentedError<ApiType>;
      TooManyReserves: AugmentedError<ApiType>;
      VestingBalance: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    capacity: {
      BalanceTooLowtoStake: AugmentedError<ApiType>;
      CannotChangeStakingType: AugmentedError<ApiType>;
      CannotRetargetToSameProvider: AugmentedError<ApiType>;
      CollectionBoundExceeded: AugmentedError<ApiType>;
      EraOutOfRange: AugmentedError<ApiType>;
      IncreaseExceedsAvailable: AugmentedError<ApiType>;
      InsufficientCapacityBalance: AugmentedError<ApiType>;
      InsufficientStakingBalance: AugmentedError<ApiType>;
      InvalidTarget: AugmentedError<ApiType>;
      MaxEpochLengthExceeded: AugmentedError<ApiType>;
      MaxRetargetsExceeded: AugmentedError<ApiType>;
      MaxUnlockingChunksExceeded: AugmentedError<ApiType>;
      MustFirstClaimRewards: AugmentedError<ApiType>;
      NoRewardsEligibleToClaim: AugmentedError<ApiType>;
      NotAProviderBoostAccount: AugmentedError<ApiType>;
      NotAStakingAccount: AugmentedError<ApiType>;
      NoThawedTokenAvailable: AugmentedError<ApiType>;
      NoUnstakedTokensAvailable: AugmentedError<ApiType>;
      StakerTargetRelationshipNotFound: AugmentedError<ApiType>;
      StakingAmountBelowMinimum: AugmentedError<ApiType>;
      TargetCapacityNotFound: AugmentedError<ApiType>;
      UnstakedAmountIsZero: AugmentedError<ApiType>;
      ZeroAmountNotAllowed: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    collatorSelection: {
      AlreadyCandidate: AugmentedError<ApiType>;
      AlreadyInvulnerable: AugmentedError<ApiType>;
      DepositTooLow: AugmentedError<ApiType>;
      IdenticalDeposit: AugmentedError<ApiType>;
      InsertToCandidateListFailed: AugmentedError<ApiType>;
      InsufficientBond: AugmentedError<ApiType>;
      InvalidUnreserve: AugmentedError<ApiType>;
      NoAssociatedValidatorId: AugmentedError<ApiType>;
      NotCandidate: AugmentedError<ApiType>;
      NotInvulnerable: AugmentedError<ApiType>;
      RemoveFromCandidateListFailed: AugmentedError<ApiType>;
      TargetIsNotCandidate: AugmentedError<ApiType>;
      TooFewEligibleCollators: AugmentedError<ApiType>;
      TooManyCandidates: AugmentedError<ApiType>;
      TooManyInvulnerables: AugmentedError<ApiType>;
      UpdateCandidateListFailed: AugmentedError<ApiType>;
      ValidatorNotRegistered: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    council: {
      AlreadyInitialized: AugmentedError<ApiType>;
      DuplicateProposal: AugmentedError<ApiType>;
      DuplicateVote: AugmentedError<ApiType>;
      NotMember: AugmentedError<ApiType>;
      PrimeAccountNotMember: AugmentedError<ApiType>;
      ProposalActive: AugmentedError<ApiType>;
      ProposalMissing: AugmentedError<ApiType>;
      TooEarly: AugmentedError<ApiType>;
      TooManyProposals: AugmentedError<ApiType>;
      WrongIndex: AugmentedError<ApiType>;
      WrongProposalLength: AugmentedError<ApiType>;
      WrongProposalWeight: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    democracy: {
      AlreadyCanceled: AugmentedError<ApiType>;
      AlreadyDelegating: AugmentedError<ApiType>;
      AlreadyVetoed: AugmentedError<ApiType>;
      DuplicateProposal: AugmentedError<ApiType>;
      InstantNotAllowed: AugmentedError<ApiType>;
      InsufficientFunds: AugmentedError<ApiType>;
      InvalidHash: AugmentedError<ApiType>;
      MaxVotesReached: AugmentedError<ApiType>;
      NoneWaiting: AugmentedError<ApiType>;
      Nonsense: AugmentedError<ApiType>;
      NoPermission: AugmentedError<ApiType>;
      NoProposal: AugmentedError<ApiType>;
      NotDelegating: AugmentedError<ApiType>;
      NotSimpleMajority: AugmentedError<ApiType>;
      NotVoter: AugmentedError<ApiType>;
      PreimageNotExist: AugmentedError<ApiType>;
      ProposalBlacklisted: AugmentedError<ApiType>;
      ProposalMissing: AugmentedError<ApiType>;
      ReferendumInvalid: AugmentedError<ApiType>;
      TooMany: AugmentedError<ApiType>;
      ValueLow: AugmentedError<ApiType>;
      VotesExist: AugmentedError<ApiType>;
      VotingPeriodLow: AugmentedError<ApiType>;
      WrongUpperBound: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    frequencyTxPayment: {
      BatchedCallAmountExceedsMaximum: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    handles: {
      HandleContainsBlockedCharacters: AugmentedError<ApiType>;
      HandleDoesNotConsistOfSupportedCharacterSets: AugmentedError<ApiType>;
      HandleIsNotAllowed: AugmentedError<ApiType>;
      HandleWithinMortalityPeriod: AugmentedError<ApiType>;
      InvalidHandle: AugmentedError<ApiType>;
      InvalidHandleByteLength: AugmentedError<ApiType>;
      InvalidHandleCharacterLength: AugmentedError<ApiType>;
      InvalidHandleEncoding: AugmentedError<ApiType>;
      InvalidMessageSourceAccount: AugmentedError<ApiType>;
      InvalidSignature: AugmentedError<ApiType>;
      MSAHandleAlreadyExists: AugmentedError<ApiType>;
      MSAHandleDoesNotExist: AugmentedError<ApiType>;
      ProofHasExpired: AugmentedError<ApiType>;
      ProofNotYetValid: AugmentedError<ApiType>;
      SuffixesExhausted: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    messages: {
      ExceedsMaxMessagePayloadSizeBytes: AugmentedError<ApiType>;
      InvalidCid: AugmentedError<ApiType>;
      InvalidMessageSourceAccount: AugmentedError<ApiType>;
      InvalidPayloadLocation: AugmentedError<ApiType>;
      InvalidSchemaId: AugmentedError<ApiType>;
      TooManyMessagesInBlock: AugmentedError<ApiType>;
      TypeConversionOverflow: AugmentedError<ApiType>;
      UnAuthorizedDelegate: AugmentedError<ApiType>;
      UnsupportedCidVersion: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    msa: {
      AddProviderSignatureVerificationFailed: AugmentedError<ApiType>;
      CannotPredictValidityPastCurrentBlock: AugmentedError<ApiType>;
      DelegationNotFound: AugmentedError<ApiType>;
      DelegationRevoked: AugmentedError<ApiType>;
      DuplicateProvider: AugmentedError<ApiType>;
      DuplicateProviderRegistryEntry: AugmentedError<ApiType>;
      ExceedsMaxProviderNameSize: AugmentedError<ApiType>;
      ExceedsMaxSchemaGrantsPerDelegation: AugmentedError<ApiType>;
      InsufficientBalanceToWithdraw: AugmentedError<ApiType>;
      InvalidSchemaId: AugmentedError<ApiType>;
      InvalidSelfProvider: AugmentedError<ApiType>;
      InvalidSelfRemoval: AugmentedError<ApiType>;
      InvalidSignature: AugmentedError<ApiType>;
      KeyAlreadyRegistered: AugmentedError<ApiType>;
      KeyLimitExceeded: AugmentedError<ApiType>;
      MsaIdOverflow: AugmentedError<ApiType>;
      MsaOwnershipInvalidSignature: AugmentedError<ApiType>;
      NewKeyOwnershipInvalidSignature: AugmentedError<ApiType>;
      NoKeyExists: AugmentedError<ApiType>;
      NotKeyOwner: AugmentedError<ApiType>;
      NotMsaOwner: AugmentedError<ApiType>;
      ProofHasExpired: AugmentedError<ApiType>;
      ProofNotYetValid: AugmentedError<ApiType>;
      ProviderNotRegistered: AugmentedError<ApiType>;
      SchemaNotGranted: AugmentedError<ApiType>;
      SignatureAlreadySubmitted: AugmentedError<ApiType>;
      SignatureRegistryCorrupted: AugmentedError<ApiType>;
      SignatureRegistryLimitExceeded: AugmentedError<ApiType>;
      UnauthorizedDelegator: AugmentedError<ApiType>;
      UnauthorizedProvider: AugmentedError<ApiType>;
      UnexpectedTokenTransferError: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    multisig: {
      AlreadyApproved: AugmentedError<ApiType>;
      AlreadyStored: AugmentedError<ApiType>;
      MaxWeightTooLow: AugmentedError<ApiType>;
      MinimumThreshold: AugmentedError<ApiType>;
      NoApprovalsNeeded: AugmentedError<ApiType>;
      NotFound: AugmentedError<ApiType>;
      NoTimepoint: AugmentedError<ApiType>;
      NotOwner: AugmentedError<ApiType>;
      SenderInSignatories: AugmentedError<ApiType>;
      SignatoriesOutOfOrder: AugmentedError<ApiType>;
      TooFewSignatories: AugmentedError<ApiType>;
      TooManySignatories: AugmentedError<ApiType>;
      UnexpectedTimepoint: AugmentedError<ApiType>;
      WrongTimepoint: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    parachainSystem: {
      HostConfigurationNotAvailable: AugmentedError<ApiType>;
      NotScheduled: AugmentedError<ApiType>;
      OverlappingUpgrades: AugmentedError<ApiType>;
      ProhibitedByPolkadot: AugmentedError<ApiType>;
      TooBig: AugmentedError<ApiType>;
      ValidationDataNotAvailable: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    passkey: {
      InvalidAccountSignature: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    preimage: {
      AlreadyNoted: AugmentedError<ApiType>;
      NotAuthorized: AugmentedError<ApiType>;
      NotNoted: AugmentedError<ApiType>;
      NotRequested: AugmentedError<ApiType>;
      Requested: AugmentedError<ApiType>;
      TooBig: AugmentedError<ApiType>;
      TooFew: AugmentedError<ApiType>;
      TooMany: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    proxy: {
      Duplicate: AugmentedError<ApiType>;
      NoPermission: AugmentedError<ApiType>;
      NoSelfProxy: AugmentedError<ApiType>;
      NotFound: AugmentedError<ApiType>;
      NotProxy: AugmentedError<ApiType>;
      TooMany: AugmentedError<ApiType>;
      Unannounced: AugmentedError<ApiType>;
      Unproxyable: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    scheduler: {
      FailedToSchedule: AugmentedError<ApiType>;
      Named: AugmentedError<ApiType>;
      NotFound: AugmentedError<ApiType>;
      RescheduleNoChange: AugmentedError<ApiType>;
      TargetBlockNumberInPast: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    schemas: {
      ExceedsMaxNumberOfVersions: AugmentedError<ApiType>;
      ExceedsMaxSchemaModelBytes: AugmentedError<ApiType>;
      InvalidSchema: AugmentedError<ApiType>;
      InvalidSchemaDescriptorLength: AugmentedError<ApiType>;
      InvalidSchemaNameCharacters: AugmentedError<ApiType>;
      InvalidSchemaNameEncoding: AugmentedError<ApiType>;
      InvalidSchemaNameLength: AugmentedError<ApiType>;
      InvalidSchemaNamespaceLength: AugmentedError<ApiType>;
      InvalidSchemaNameStructure: AugmentedError<ApiType>;
      InvalidSetting: AugmentedError<ApiType>;
      LessThanMinSchemaModelBytes: AugmentedError<ApiType>;
      SchemaCountOverflow: AugmentedError<ApiType>;
      SchemaIdAlreadyExists: AugmentedError<ApiType>;
      SchemaIdAlreadyHasName: AugmentedError<ApiType>;
      SchemaIdDoesNotExist: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    session: {
      DuplicatedKey: AugmentedError<ApiType>;
      InvalidProof: AugmentedError<ApiType>;
      NoAccount: AugmentedError<ApiType>;
      NoAssociatedValidatorId: AugmentedError<ApiType>;
      NoKeys: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    statefulStorage: {
      CorruptedState: AugmentedError<ApiType>;
      InvalidItemAction: AugmentedError<ApiType>;
      InvalidMessageSourceAccount: AugmentedError<ApiType>;
      InvalidSchemaId: AugmentedError<ApiType>;
      InvalidSignature: AugmentedError<ApiType>;
      PageExceedsMaxPageSizeBytes: AugmentedError<ApiType>;
      PageIdExceedsMaxAllowed: AugmentedError<ApiType>;
      ProofHasExpired: AugmentedError<ApiType>;
      ProofNotYetValid: AugmentedError<ApiType>;
      SchemaPayloadLocationMismatch: AugmentedError<ApiType>;
      StalePageState: AugmentedError<ApiType>;
      UnauthorizedDelegate: AugmentedError<ApiType>;
      UnsupportedOperationForSchema: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    system: {
      CallFiltered: AugmentedError<ApiType>;
      FailedToExtractRuntimeVersion: AugmentedError<ApiType>;
      InvalidSpecName: AugmentedError<ApiType>;
      MultiBlockMigrationsOngoing: AugmentedError<ApiType>;
      NonDefaultComposite: AugmentedError<ApiType>;
      NonZeroRefCount: AugmentedError<ApiType>;
      NothingAuthorized: AugmentedError<ApiType>;
      SpecVersionNeedsToIncrease: AugmentedError<ApiType>;
      Unauthorized: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    technicalCommittee: {
      AlreadyInitialized: AugmentedError<ApiType>;
      DuplicateProposal: AugmentedError<ApiType>;
      DuplicateVote: AugmentedError<ApiType>;
      NotMember: AugmentedError<ApiType>;
      PrimeAccountNotMember: AugmentedError<ApiType>;
      ProposalActive: AugmentedError<ApiType>;
      ProposalMissing: AugmentedError<ApiType>;
      TooEarly: AugmentedError<ApiType>;
      TooManyProposals: AugmentedError<ApiType>;
      WrongIndex: AugmentedError<ApiType>;
      WrongProposalLength: AugmentedError<ApiType>;
      WrongProposalWeight: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    timeRelease: {
      AmountLow: AugmentedError<ApiType>;
      DuplicateScheduleName: AugmentedError<ApiType>;
      InsufficientBalanceToFreeze: AugmentedError<ApiType>;
      MaxReleaseSchedulesExceeded: AugmentedError<ApiType>;
      NotFound: AugmentedError<ApiType>;
      TooManyReleaseSchedules: AugmentedError<ApiType>;
      ZeroReleasePeriod: AugmentedError<ApiType>;
      ZeroReleasePeriodCount: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    treasury: {
      AlreadyAttempted: AugmentedError<ApiType>;
      EarlyPayout: AugmentedError<ApiType>;
      FailedToConvertBalance: AugmentedError<ApiType>;
      Inconclusive: AugmentedError<ApiType>;
      InsufficientPermission: AugmentedError<ApiType>;
      InsufficientProposersBalance: AugmentedError<ApiType>;
      InvalidIndex: AugmentedError<ApiType>;
      NotAttempted: AugmentedError<ApiType>;
      PayoutError: AugmentedError<ApiType>;
      ProposalNotApproved: AugmentedError<ApiType>;
      SpendExpired: AugmentedError<ApiType>;
      TooManyApprovals: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
    utility: {
      TooManyCalls: AugmentedError<ApiType>;
      /**
       * Generic error
       **/
      [key: string]: AugmentedError<ApiType>;
    };
  } // AugmentedErrors
} // declare module
