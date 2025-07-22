declare const _default: {
    /**
     * Lookup3: frame_system::AccountInfo<Nonce, pallet_balances::types::AccountData<Balance>>
     **/
    FrameSystemAccountInfo: {
        nonce: string;
        consumers: string;
        providers: string;
        sufficients: string;
        data: string;
    };
    /**
     * Lookup5: pallet_balances::types::AccountData<Balance>
     **/
    PalletBalancesAccountData: {
        free: string;
        reserved: string;
        frozen: string;
        flags: string;
    };
    /**
     * Lookup9: frame_support::dispatch::PerDispatchClass<sp_weights::weight_v2::Weight>
     **/
    FrameSupportDispatchPerDispatchClassWeight: {
        normal: string;
        operational: string;
        mandatory: string;
    };
    /**
     * Lookup10: sp_weights::weight_v2::Weight
     **/
    SpWeightsWeightV2Weight: {
        refTime: string;
        proofSize: string;
    };
    /**
     * Lookup15: sp_runtime::generic::digest::Digest
     **/
    SpRuntimeDigest: {
        logs: string;
    };
    /**
     * Lookup17: sp_runtime::generic::digest::DigestItem
     **/
    SpRuntimeDigestDigestItem: {
        _enum: {
            Other: string;
            __Unused1: string;
            __Unused2: string;
            __Unused3: string;
            Consensus: string;
            Seal: string;
            PreRuntime: string;
            __Unused7: string;
            RuntimeEnvironmentUpdated: string;
        };
    };
    /**
     * Lookup20: frame_system::EventRecord<frequency_runtime::RuntimeEvent, primitive_types::H256>
     **/
    FrameSystemEventRecord: {
        phase: string;
        event: string;
        topics: string;
    };
    /**
     * Lookup22: frame_system::pallet::Event<T>
     **/
    FrameSystemEvent: {
        _enum: {
            ExtrinsicSuccess: {
                dispatchInfo: string;
            };
            ExtrinsicFailed: {
                dispatchError: string;
                dispatchInfo: string;
            };
            CodeUpdated: string;
            NewAccount: {
                account: string;
            };
            KilledAccount: {
                account: string;
            };
            Remarked: {
                _alias: {
                    hash_: string;
                };
                sender: string;
                hash_: string;
            };
            UpgradeAuthorized: {
                codeHash: string;
                checkVersion: string;
            };
            RejectedInvalidAuthorizedUpgrade: {
                codeHash: string;
                error: string;
            };
        };
    };
    /**
     * Lookup23: frame_system::DispatchEventInfo
     **/
    FrameSystemDispatchEventInfo: {
        weight: string;
        class: string;
        paysFee: string;
    };
    /**
     * Lookup24: frame_support::dispatch::DispatchClass
     **/
    FrameSupportDispatchDispatchClass: {
        _enum: string[];
    };
    /**
     * Lookup25: frame_support::dispatch::Pays
     **/
    FrameSupportDispatchPays: {
        _enum: string[];
    };
    /**
     * Lookup26: sp_runtime::DispatchError
     **/
    SpRuntimeDispatchError: {
        _enum: {
            Other: string;
            CannotLookup: string;
            BadOrigin: string;
            Module: string;
            ConsumerRemaining: string;
            NoProviders: string;
            TooManyConsumers: string;
            Token: string;
            Arithmetic: string;
            Transactional: string;
            Exhausted: string;
            Corruption: string;
            Unavailable: string;
            RootNotAllowed: string;
            Trie: string;
        };
    };
    /**
     * Lookup27: sp_runtime::ModuleError
     **/
    SpRuntimeModuleError: {
        index: string;
        error: string;
    };
    /**
     * Lookup28: sp_runtime::TokenError
     **/
    SpRuntimeTokenError: {
        _enum: string[];
    };
    /**
     * Lookup29: sp_arithmetic::ArithmeticError
     **/
    SpArithmeticArithmeticError: {
        _enum: string[];
    };
    /**
     * Lookup30: sp_runtime::TransactionalError
     **/
    SpRuntimeTransactionalError: {
        _enum: string[];
    };
    /**
     * Lookup31: sp_runtime::proving_trie::TrieError
     **/
    SpRuntimeProvingTrieTrieError: {
        _enum: string[];
    };
    /**
     * Lookup32: cumulus_pallet_parachain_system::pallet::Event<T>
     **/
    CumulusPalletParachainSystemEvent: {
        _enum: {
            ValidationFunctionStored: string;
            ValidationFunctionApplied: {
                relayChainBlockNum: string;
            };
            ValidationFunctionDiscarded: string;
            DownwardMessagesReceived: {
                count: string;
            };
            DownwardMessagesProcessed: {
                weightUsed: string;
                dmqHead: string;
            };
            UpwardMessageSent: {
                messageHash: string;
            };
        };
    };
    /**
     * Lookup34: pallet_sudo::pallet::Event<T>
     **/
    PalletSudoEvent: {
        _enum: {
            Sudid: {
                sudoResult: string;
            };
            KeyChanged: {
                _alias: {
                    new_: string;
                };
                old: string;
                new_: string;
            };
            KeyRemoved: string;
            SudoAsDone: {
                sudoResult: string;
            };
        };
    };
    /**
     * Lookup38: pallet_preimage::pallet::Event<T>
     **/
    PalletPreimageEvent: {
        _enum: {
            Noted: {
                _alias: {
                    hash_: string;
                };
                hash_: string;
            };
            Requested: {
                _alias: {
                    hash_: string;
                };
                hash_: string;
            };
            Cleared: {
                _alias: {
                    hash_: string;
                };
                hash_: string;
            };
        };
    };
    /**
     * Lookup39: pallet_democracy::pallet::Event<T>
     **/
    PalletDemocracyEvent: {
        _enum: {
            Proposed: {
                proposalIndex: string;
                deposit: string;
            };
            Tabled: {
                proposalIndex: string;
                deposit: string;
            };
            ExternalTabled: string;
            Started: {
                refIndex: string;
                threshold: string;
            };
            Passed: {
                refIndex: string;
            };
            NotPassed: {
                refIndex: string;
            };
            Cancelled: {
                refIndex: string;
            };
            Delegated: {
                who: string;
                target: string;
            };
            Undelegated: {
                account: string;
            };
            Vetoed: {
                who: string;
                proposalHash: string;
                until: string;
            };
            Blacklisted: {
                proposalHash: string;
            };
            Voted: {
                voter: string;
                refIndex: string;
                vote: string;
            };
            Seconded: {
                seconder: string;
                propIndex: string;
            };
            ProposalCanceled: {
                propIndex: string;
            };
            MetadataSet: {
                _alias: {
                    hash_: string;
                };
                owner: string;
                hash_: string;
            };
            MetadataCleared: {
                _alias: {
                    hash_: string;
                };
                owner: string;
                hash_: string;
            };
            MetadataTransferred: {
                _alias: {
                    hash_: string;
                };
                prevOwner: string;
                owner: string;
                hash_: string;
            };
        };
    };
    /**
     * Lookup40: pallet_democracy::vote_threshold::VoteThreshold
     **/
    PalletDemocracyVoteThreshold: {
        _enum: string[];
    };
    /**
     * Lookup41: pallet_democracy::vote::AccountVote<Balance>
     **/
    PalletDemocracyVoteAccountVote: {
        _enum: {
            Standard: {
                vote: string;
                balance: string;
            };
            Split: {
                aye: string;
                nay: string;
            };
        };
    };
    /**
     * Lookup43: pallet_democracy::types::MetadataOwner
     **/
    PalletDemocracyMetadataOwner: {
        _enum: {
            External: string;
            Proposal: string;
            Referendum: string;
        };
    };
    /**
     * Lookup44: pallet_scheduler::pallet::Event<T>
     **/
    PalletSchedulerEvent: {
        _enum: {
            Scheduled: {
                when: string;
                index: string;
            };
            Canceled: {
                when: string;
                index: string;
            };
            Dispatched: {
                task: string;
                id: string;
                result: string;
            };
            RetrySet: {
                task: string;
                id: string;
                period: string;
                retries: string;
            };
            RetryCancelled: {
                task: string;
                id: string;
            };
            CallUnavailable: {
                task: string;
                id: string;
            };
            PeriodicFailed: {
                task: string;
                id: string;
            };
            RetryFailed: {
                task: string;
                id: string;
            };
            PermanentlyOverweight: {
                task: string;
                id: string;
            };
            AgendaIncomplete: {
                when: string;
            };
        };
    };
    /**
     * Lookup46: pallet_utility::pallet::Event
     **/
    PalletUtilityEvent: {
        _enum: {
            BatchInterrupted: {
                index: string;
                error: string;
            };
            BatchCompleted: string;
            BatchCompletedWithErrors: string;
            ItemCompleted: string;
            ItemFailed: {
                error: string;
            };
            DispatchedAs: {
                result: string;
            };
            IfElseMainSuccess: string;
            IfElseFallbackCalled: {
                mainError: string;
            };
        };
    };
    /**
     * Lookup47: pallet_balances::pallet::Event<T, I>
     **/
    PalletBalancesEvent: {
        _enum: {
            Endowed: {
                account: string;
                freeBalance: string;
            };
            DustLost: {
                account: string;
                amount: string;
            };
            Transfer: {
                from: string;
                to: string;
                amount: string;
            };
            BalanceSet: {
                who: string;
                free: string;
            };
            Reserved: {
                who: string;
                amount: string;
            };
            Unreserved: {
                who: string;
                amount: string;
            };
            ReserveRepatriated: {
                from: string;
                to: string;
                amount: string;
                destinationStatus: string;
            };
            Deposit: {
                who: string;
                amount: string;
            };
            Withdraw: {
                who: string;
                amount: string;
            };
            Slashed: {
                who: string;
                amount: string;
            };
            Minted: {
                who: string;
                amount: string;
            };
            Burned: {
                who: string;
                amount: string;
            };
            Suspended: {
                who: string;
                amount: string;
            };
            Restored: {
                who: string;
                amount: string;
            };
            Upgraded: {
                who: string;
            };
            Issued: {
                amount: string;
            };
            Rescinded: {
                amount: string;
            };
            Locked: {
                who: string;
                amount: string;
            };
            Unlocked: {
                who: string;
                amount: string;
            };
            Frozen: {
                who: string;
                amount: string;
            };
            Thawed: {
                who: string;
                amount: string;
            };
            TotalIssuanceForced: {
                _alias: {
                    new_: string;
                };
                old: string;
                new_: string;
            };
        };
    };
    /**
     * Lookup48: frame_support::traits::tokens::misc::BalanceStatus
     **/
    FrameSupportTokensMiscBalanceStatus: {
        _enum: string[];
    };
    /**
     * Lookup49: pallet_transaction_payment::pallet::Event<T>
     **/
    PalletTransactionPaymentEvent: {
        _enum: {
            TransactionFeePaid: {
                who: string;
                actualFee: string;
                tip: string;
            };
        };
    };
    /**
     * Lookup50: pallet_collective::pallet::Event<T, I>
     **/
    PalletCollectiveEvent: {
        _enum: {
            Proposed: {
                account: string;
                proposalIndex: string;
                proposalHash: string;
                threshold: string;
            };
            Voted: {
                account: string;
                proposalHash: string;
                voted: string;
                yes: string;
                no: string;
            };
            Approved: {
                proposalHash: string;
            };
            Disapproved: {
                proposalHash: string;
            };
            Executed: {
                proposalHash: string;
                result: string;
            };
            MemberExecuted: {
                proposalHash: string;
                result: string;
            };
            Closed: {
                proposalHash: string;
                yes: string;
                no: string;
            };
            Killed: {
                proposalHash: string;
            };
            ProposalCostBurned: {
                proposalHash: string;
                who: string;
            };
            ProposalCostReleased: {
                proposalHash: string;
                who: string;
            };
        };
    };
    /**
     * Lookup52: pallet_treasury::pallet::Event<T, I>
     **/
    PalletTreasuryEvent: {
        _enum: {
            Proposed: {
                proposalIndex: string;
            };
            Spending: {
                budgetRemaining: string;
            };
            Awarded: {
                proposalIndex: string;
                award: string;
                account: string;
            };
            Rejected: {
                proposalIndex: string;
                slashed: string;
            };
            Burnt: {
                burntFunds: string;
            };
            Rollover: {
                rolloverBalance: string;
            };
            Deposit: {
                value: string;
            };
            SpendApproved: {
                proposalIndex: string;
                amount: string;
                beneficiary: string;
            };
            UpdatedInactive: {
                reactivated: string;
                deactivated: string;
            };
            AssetSpendApproved: {
                index: string;
                assetKind: string;
                amount: string;
                beneficiary: string;
                validFrom: string;
                expireAt: string;
            };
            AssetSpendVoided: {
                index: string;
            };
            Paid: {
                index: string;
                paymentId: string;
            };
            PaymentFailed: {
                index: string;
                paymentId: string;
            };
            SpendProcessed: {
                index: string;
            };
        };
    };
    /**
     * Lookup53: pallet_collator_selection::pallet::Event<T>
     **/
    PalletCollatorSelectionEvent: {
        _enum: {
            NewInvulnerables: {
                invulnerables: string;
            };
            InvulnerableAdded: {
                accountId: string;
            };
            InvulnerableRemoved: {
                accountId: string;
            };
            NewDesiredCandidates: {
                desiredCandidates: string;
            };
            NewCandidacyBond: {
                bondAmount: string;
            };
            CandidateAdded: {
                accountId: string;
                deposit: string;
            };
            CandidateBondUpdated: {
                accountId: string;
                deposit: string;
            };
            CandidateRemoved: {
                accountId: string;
            };
            CandidateReplaced: {
                _alias: {
                    new_: string;
                };
                old: string;
                new_: string;
                deposit: string;
            };
            InvalidInvulnerableSkipped: {
                accountId: string;
            };
        };
    };
    /**
     * Lookup55: pallet_session::pallet::Event<T>
     **/
    PalletSessionEvent: {
        _enum: {
            NewSession: {
                sessionIndex: string;
            };
            ValidatorDisabled: {
                validator: string;
            };
            ValidatorReenabled: {
                validator: string;
            };
        };
    };
    /**
     * Lookup56: pallet_multisig::pallet::Event<T>
     **/
    PalletMultisigEvent: {
        _enum: {
            NewMultisig: {
                approving: string;
                multisig: string;
                callHash: string;
            };
            MultisigApproval: {
                approving: string;
                timepoint: string;
                multisig: string;
                callHash: string;
            };
            MultisigExecuted: {
                approving: string;
                timepoint: string;
                multisig: string;
                callHash: string;
                result: string;
            };
            MultisigCancelled: {
                cancelling: string;
                timepoint: string;
                multisig: string;
                callHash: string;
            };
            DepositPoked: {
                who: string;
                callHash: string;
                oldDeposit: string;
                newDeposit: string;
            };
        };
    };
    /**
     * Lookup57: pallet_multisig::Timepoint<BlockNumber>
     **/
    PalletMultisigTimepoint: {
        height: string;
        index: string;
    };
    /**
     * Lookup58: pallet_time_release::module::Event<T>
     **/
    PalletTimeReleaseModuleEvent: {
        _enum: {
            ReleaseScheduleAdded: {
                from: string;
                to: string;
                releaseSchedule: string;
            };
            Claimed: {
                who: string;
                amount: string;
            };
            ReleaseSchedulesUpdated: {
                who: string;
            };
        };
    };
    /**
     * Lookup59: pallet_time_release::types::ReleaseSchedule<BlockNumber, Balance>
     **/
    PalletTimeReleaseReleaseSchedule: {
        start: string;
        period: string;
        periodCount: string;
        perPeriod: string;
    };
    /**
     * Lookup61: pallet_proxy::pallet::Event<T>
     **/
    PalletProxyEvent: {
        _enum: {
            ProxyExecuted: {
                result: string;
            };
            PureCreated: {
                pure: string;
                who: string;
                proxyType: string;
                disambiguationIndex: string;
            };
            Announced: {
                real: string;
                proxy: string;
                callHash: string;
            };
            ProxyAdded: {
                delegator: string;
                delegatee: string;
                proxyType: string;
                delay: string;
            };
            ProxyRemoved: {
                delegator: string;
                delegatee: string;
                proxyType: string;
                delay: string;
            };
            DepositPoked: {
                who: string;
                kind: string;
                oldDeposit: string;
                newDeposit: string;
            };
        };
    };
    /**
     * Lookup62: common_runtime::proxy::ProxyType
     **/
    CommonRuntimeProxyProxyType: {
        _enum: string[];
    };
    /**
     * Lookup64: pallet_proxy::DepositKind
     **/
    PalletProxyDepositKind: {
        _enum: string[];
    };
    /**
     * Lookup65: pallet_msa::pallet::Event<T>
     **/
    PalletMsaEvent: {
        _enum: {
            MsaCreated: {
                msaId: string;
                key: string;
            };
            PublicKeyAdded: {
                msaId: string;
                key: string;
            };
            PublicKeyDeleted: {
                key: string;
            };
            DelegationGranted: {
                providerId: string;
                delegatorId: string;
            };
            ProviderCreated: {
                providerId: string;
            };
            DelegationRevoked: {
                providerId: string;
                delegatorId: string;
            };
            MsaRetired: {
                msaId: string;
            };
            DelegationUpdated: {
                providerId: string;
                delegatorId: string;
            };
            RecoveryCommitmentAdded: {
                who: string;
                msaId: string;
                recoveryCommitment: string;
            };
            RecoveryProviderApproved: {
                providerId: string;
            };
            RecoveryProviderRemoved: {
                providerId: string;
            };
            AccountRecovered: {
                msaId: string;
                recoveryProvider: string;
                newControlKey: string;
            };
            RecoveryCommitmentInvalidated: {
                msaId: string;
                recoveryCommitment: string;
            };
        };
    };
    /**
     * Lookup68: pallet_messages::pallet::Event<T>
     **/
    PalletMessagesEvent: {
        _enum: {
            MessagesStored: {
                schemaId: string;
                blockNumber: string;
            };
            MessagesInBlock: string;
        };
    };
    /**
     * Lookup69: pallet_schemas::pallet::Event<T>
     **/
    PalletSchemasEvent: {
        _enum: {
            SchemaCreated: {
                key: string;
                schemaId: string;
            };
            SchemaMaxSizeChanged: {
                maxSize: string;
            };
            SchemaNameCreated: {
                schemaId: string;
                name: string;
            };
        };
    };
    /**
     * Lookup70: pallet_stateful_storage::pallet::Event<T>
     **/
    PalletStatefulStorageEvent: {
        _enum: {
            ItemizedPageUpdated: {
                msaId: string;
                schemaId: string;
                prevContentHash: string;
                currContentHash: string;
            };
            ItemizedPageDeleted: {
                msaId: string;
                schemaId: string;
                prevContentHash: string;
            };
            PaginatedPageUpdated: {
                msaId: string;
                schemaId: string;
                pageId: string;
                prevContentHash: string;
                currContentHash: string;
            };
            PaginatedPageDeleted: {
                msaId: string;
                schemaId: string;
                pageId: string;
                prevContentHash: string;
            };
        };
    };
    /**
     * Lookup71: pallet_capacity::pallet::Event<T>
     **/
    PalletCapacityEvent: {
        _enum: {
            Staked: {
                account: string;
                target: string;
                amount: string;
                capacity: string;
            };
            StakeWithdrawn: {
                account: string;
                amount: string;
            };
            UnStaked: {
                account: string;
                target: string;
                amount: string;
                capacity: string;
            };
            EpochLengthUpdated: {
                blocks: string;
            };
            CapacityWithdrawn: {
                msaId: string;
                amount: string;
            };
            StakingTargetChanged: {
                account: string;
                fromMsa: string;
                toMsa: string;
                amount: string;
            };
            ProviderBoosted: {
                account: string;
                target: string;
                amount: string;
                capacity: string;
            };
            ProviderBoostRewardClaimed: {
                account: string;
                rewardAmount: string;
            };
        };
    };
    /**
     * Lookup72: pallet_frequency_tx_payment::pallet::Event<T>
     **/
    PalletFrequencyTxPaymentEvent: string;
    /**
     * Lookup73: pallet_handles::pallet::Event<T>
     **/
    PalletHandlesEvent: {
        _enum: {
            HandleClaimed: {
                msaId: string;
                handle: string;
            };
            HandleRetired: {
                msaId: string;
                handle: string;
            };
        };
    };
    /**
     * Lookup74: pallet_passkey::module::Event<T>
     **/
    PalletPasskeyModuleEvent: {
        _enum: {
            TransactionExecutionSuccess: {
                accountId: string;
            };
        };
    };
    /**
     * Lookup75: frame_system::Phase
     **/
    FrameSystemPhase: {
        _enum: {
            ApplyExtrinsic: string;
            Finalization: string;
            Initialization: string;
        };
    };
    /**
     * Lookup78: frame_system::LastRuntimeUpgradeInfo
     **/
    FrameSystemLastRuntimeUpgradeInfo: {
        specVersion: string;
        specName: string;
    };
    /**
     * Lookup82: frame_system::CodeUpgradeAuthorization<T>
     **/
    FrameSystemCodeUpgradeAuthorization: {
        codeHash: string;
        checkVersion: string;
    };
    /**
     * Lookup83: frame_system::pallet::Call<T>
     **/
    FrameSystemCall: {
        _enum: {
            remark: {
                remark: string;
            };
            set_heap_pages: {
                pages: string;
            };
            set_code: {
                code: string;
            };
            set_code_without_checks: {
                code: string;
            };
            set_storage: {
                items: string;
            };
            kill_storage: {
                _alias: {
                    keys_: string;
                };
                keys_: string;
            };
            kill_prefix: {
                prefix: string;
                subkeys: string;
            };
            remark_with_event: {
                remark: string;
            };
            __Unused8: string;
            authorize_upgrade: {
                codeHash: string;
            };
            authorize_upgrade_without_checks: {
                codeHash: string;
            };
            apply_authorized_upgrade: {
                code: string;
            };
        };
    };
    /**
     * Lookup87: frame_system::limits::BlockWeights
     **/
    FrameSystemLimitsBlockWeights: {
        baseBlock: string;
        maxBlock: string;
        perClass: string;
    };
    /**
     * Lookup88: frame_support::dispatch::PerDispatchClass<frame_system::limits::WeightsPerClass>
     **/
    FrameSupportDispatchPerDispatchClassWeightsPerClass: {
        normal: string;
        operational: string;
        mandatory: string;
    };
    /**
     * Lookup89: frame_system::limits::WeightsPerClass
     **/
    FrameSystemLimitsWeightsPerClass: {
        baseExtrinsic: string;
        maxExtrinsic: string;
        maxTotal: string;
        reserved: string;
    };
    /**
     * Lookup91: frame_system::limits::BlockLength
     **/
    FrameSystemLimitsBlockLength: {
        max: string;
    };
    /**
     * Lookup92: frame_support::dispatch::PerDispatchClass<T>
     **/
    FrameSupportDispatchPerDispatchClassU32: {
        normal: string;
        operational: string;
        mandatory: string;
    };
    /**
     * Lookup93: sp_weights::RuntimeDbWeight
     **/
    SpWeightsRuntimeDbWeight: {
        read: string;
        write: string;
    };
    /**
     * Lookup94: sp_version::RuntimeVersion
     **/
    SpVersionRuntimeVersion: {
        specName: string;
        implName: string;
        authoringVersion: string;
        specVersion: string;
        implVersion: string;
        apis: string;
        transactionVersion: string;
        systemVersion: string;
    };
    /**
     * Lookup99: frame_system::pallet::Error<T>
     **/
    FrameSystemError: {
        _enum: string[];
    };
    /**
     * Lookup101: cumulus_pallet_parachain_system::unincluded_segment::Ancestor<primitive_types::H256>
     **/
    CumulusPalletParachainSystemUnincludedSegmentAncestor: {
        usedBandwidth: string;
        paraHeadHash: string;
        consumedGoAheadSignal: string;
    };
    /**
     * Lookup102: cumulus_pallet_parachain_system::unincluded_segment::UsedBandwidth
     **/
    CumulusPalletParachainSystemUnincludedSegmentUsedBandwidth: {
        umpMsgCount: string;
        umpTotalBytes: string;
        hrmpOutgoing: string;
    };
    /**
     * Lookup105: cumulus_pallet_parachain_system::unincluded_segment::HrmpChannelUpdate
     **/
    CumulusPalletParachainSystemUnincludedSegmentHrmpChannelUpdate: {
        msgCount: string;
        totalBytes: string;
    };
    /**
     * Lookup110: polkadot_primitives::v8::UpgradeGoAhead
     **/
    PolkadotPrimitivesV8UpgradeGoAhead: {
        _enum: string[];
    };
    /**
     * Lookup111: cumulus_pallet_parachain_system::unincluded_segment::SegmentTracker<primitive_types::H256>
     **/
    CumulusPalletParachainSystemUnincludedSegmentSegmentTracker: {
        usedBandwidth: string;
        hrmpWatermark: string;
        consumedGoAheadSignal: string;
    };
    /**
     * Lookup113: polkadot_primitives::v8::PersistedValidationData<primitive_types::H256, N>
     **/
    PolkadotPrimitivesV8PersistedValidationData: {
        parentHead: string;
        relayParentNumber: string;
        relayParentStorageRoot: string;
        maxPovSize: string;
    };
    /**
     * Lookup116: polkadot_primitives::v8::UpgradeRestriction
     **/
    PolkadotPrimitivesV8UpgradeRestriction: {
        _enum: string[];
    };
    /**
     * Lookup117: sp_trie::storage_proof::StorageProof
     **/
    SpTrieStorageProof: {
        trieNodes: string;
    };
    /**
     * Lookup119: cumulus_pallet_parachain_system::relay_state_snapshot::MessagingStateSnapshot
     **/
    CumulusPalletParachainSystemRelayStateSnapshotMessagingStateSnapshot: {
        dmqMqcHead: string;
        relayDispatchQueueRemainingCapacity: string;
        ingressChannels: string;
        egressChannels: string;
    };
    /**
     * Lookup120: cumulus_pallet_parachain_system::relay_state_snapshot::RelayDispatchQueueRemainingCapacity
     **/
    CumulusPalletParachainSystemRelayStateSnapshotRelayDispatchQueueRemainingCapacity: {
        remainingCount: string;
        remainingSize: string;
    };
    /**
     * Lookup123: polkadot_primitives::v8::AbridgedHrmpChannel
     **/
    PolkadotPrimitivesV8AbridgedHrmpChannel: {
        maxCapacity: string;
        maxTotalSize: string;
        maxMessageSize: string;
        msgCount: string;
        totalSize: string;
        mqcHead: string;
    };
    /**
     * Lookup124: polkadot_primitives::v8::AbridgedHostConfiguration
     **/
    PolkadotPrimitivesV8AbridgedHostConfiguration: {
        maxCodeSize: string;
        maxHeadDataSize: string;
        maxUpwardQueueCount: string;
        maxUpwardQueueSize: string;
        maxUpwardMessageSize: string;
        maxUpwardMessageNumPerCandidate: string;
        hrmpMaxMessageNumPerCandidate: string;
        validationUpgradeCooldown: string;
        validationUpgradeDelay: string;
        asyncBackingParams: string;
    };
    /**
     * Lookup125: polkadot_primitives::v8::async_backing::AsyncBackingParams
     **/
    PolkadotPrimitivesV8AsyncBackingAsyncBackingParams: {
        maxCandidateDepth: string;
        allowedAncestryLen: string;
    };
    /**
     * Lookup131: polkadot_core_primitives::OutboundHrmpMessage<polkadot_parachain_primitives::primitives::Id>
     **/
    PolkadotCorePrimitivesOutboundHrmpMessage: {
        recipient: string;
        data: string;
    };
    /**
     * Lookup133: cumulus_pallet_parachain_system::pallet::Call<T>
     **/
    CumulusPalletParachainSystemCall: {
        _enum: {
            set_validation_data: {
                data: string;
            };
            sudo_send_upward_message: {
                message: string;
            };
        };
    };
    /**
     * Lookup134: cumulus_primitives_parachain_inherent::ParachainInherentData
     **/
    CumulusPrimitivesParachainInherentParachainInherentData: {
        validationData: string;
        relayChainState: string;
        downwardMessages: string;
        horizontalMessages: string;
    };
    /**
     * Lookup136: polkadot_core_primitives::InboundDownwardMessage<BlockNumber>
     **/
    PolkadotCorePrimitivesInboundDownwardMessage: {
        sentAt: string;
        msg: string;
    };
    /**
     * Lookup139: polkadot_core_primitives::InboundHrmpMessage<BlockNumber>
     **/
    PolkadotCorePrimitivesInboundHrmpMessage: {
        sentAt: string;
        data: string;
    };
    /**
     * Lookup142: cumulus_pallet_parachain_system::pallet::Error<T>
     **/
    CumulusPalletParachainSystemError: {
        _enum: string[];
    };
    /**
     * Lookup143: pallet_timestamp::pallet::Call<T>
     **/
    PalletTimestampCall: {
        _enum: {
            set: {
                now: string;
            };
        };
    };
    /**
     * Lookup144: pallet_sudo::pallet::Call<T>
     **/
    PalletSudoCall: {
        _enum: {
            sudo: {
                call: string;
            };
            sudo_unchecked_weight: {
                call: string;
                weight: string;
            };
            set_key: {
                _alias: {
                    new_: string;
                };
                new_: string;
            };
            sudo_as: {
                who: string;
                call: string;
            };
            remove_key: string;
        };
    };
    /**
     * Lookup146: pallet_preimage::pallet::Call<T>
     **/
    PalletPreimageCall: {
        _enum: {
            note_preimage: {
                bytes: string;
            };
            unnote_preimage: {
                _alias: {
                    hash_: string;
                };
                hash_: string;
            };
            request_preimage: {
                _alias: {
                    hash_: string;
                };
                hash_: string;
            };
            unrequest_preimage: {
                _alias: {
                    hash_: string;
                };
                hash_: string;
            };
            ensure_updated: {
                hashes: string;
            };
        };
    };
    /**
     * Lookup147: pallet_democracy::pallet::Call<T>
     **/
    PalletDemocracyCall: {
        _enum: {
            propose: {
                proposal: string;
                value: string;
            };
            second: {
                proposal: string;
            };
            vote: {
                refIndex: string;
                vote: string;
            };
            emergency_cancel: {
                refIndex: string;
            };
            external_propose: {
                proposal: string;
            };
            external_propose_majority: {
                proposal: string;
            };
            external_propose_default: {
                proposal: string;
            };
            fast_track: {
                proposalHash: string;
                votingPeriod: string;
                delay: string;
            };
            veto_external: {
                proposalHash: string;
            };
            cancel_referendum: {
                refIndex: string;
            };
            delegate: {
                to: string;
                conviction: string;
                balance: string;
            };
            undelegate: string;
            clear_public_proposals: string;
            unlock: {
                target: string;
            };
            remove_vote: {
                index: string;
            };
            remove_other_vote: {
                target: string;
                index: string;
            };
            blacklist: {
                proposalHash: string;
                maybeRefIndex: string;
            };
            cancel_proposal: {
                propIndex: string;
            };
            set_metadata: {
                owner: string;
                maybeHash: string;
            };
        };
    };
    /**
     * Lookup148: frame_support::traits::preimages::Bounded<frequency_runtime::RuntimeCall, sp_runtime::traits::BlakeTwo256>
     **/
    FrameSupportPreimagesBounded: {
        _enum: {
            Legacy: {
                _alias: {
                    hash_: string;
                };
                hash_: string;
            };
            Inline: string;
            Lookup: {
                _alias: {
                    hash_: string;
                };
                hash_: string;
                len: string;
            };
        };
    };
    /**
     * Lookup149: sp_runtime::traits::BlakeTwo256
     **/
    SpRuntimeBlakeTwo256: string;
    /**
     * Lookup154: pallet_democracy::conviction::Conviction
     **/
    PalletDemocracyConviction: {
        _enum: string[];
    };
    /**
     * Lookup155: pallet_scheduler::pallet::Call<T>
     **/
    PalletSchedulerCall: {
        _enum: {
            schedule: {
                when: string;
                maybePeriodic: string;
                priority: string;
                call: string;
            };
            cancel: {
                when: string;
                index: string;
            };
            schedule_named: {
                id: string;
                when: string;
                maybePeriodic: string;
                priority: string;
                call: string;
            };
            cancel_named: {
                id: string;
            };
            schedule_after: {
                after: string;
                maybePeriodic: string;
                priority: string;
                call: string;
            };
            schedule_named_after: {
                id: string;
                after: string;
                maybePeriodic: string;
                priority: string;
                call: string;
            };
            set_retry: {
                task: string;
                retries: string;
                period: string;
            };
            set_retry_named: {
                id: string;
                retries: string;
                period: string;
            };
            cancel_retry: {
                task: string;
            };
            cancel_retry_named: {
                id: string;
            };
        };
    };
    /**
     * Lookup157: pallet_utility::pallet::Call<T>
     **/
    PalletUtilityCall: {
        _enum: {
            batch: {
                calls: string;
            };
            as_derivative: {
                index: string;
                call: string;
            };
            batch_all: {
                calls: string;
            };
            dispatch_as: {
                asOrigin: string;
                call: string;
            };
            force_batch: {
                calls: string;
            };
            with_weight: {
                call: string;
                weight: string;
            };
            if_else: {
                main: string;
                fallback: string;
            };
            dispatch_as_fallible: {
                asOrigin: string;
                call: string;
            };
        };
    };
    /**
     * Lookup159: frequency_runtime::OriginCaller
     **/
    FrequencyRuntimeOriginCaller: {
        _enum: {
            system: string;
            __Unused1: string;
            __Unused2: string;
            __Unused3: string;
            __Unused4: string;
            __Unused5: string;
            __Unused6: string;
            __Unused7: string;
            __Unused8: string;
            __Unused9: string;
            __Unused10: string;
            __Unused11: string;
            Council: string;
            TechnicalCommittee: string;
            __Unused14: string;
            __Unused15: string;
            __Unused16: string;
            __Unused17: string;
            __Unused18: string;
            __Unused19: string;
            __Unused20: string;
            __Unused21: string;
            __Unused22: string;
            __Unused23: string;
            __Unused24: string;
            __Unused25: string;
            __Unused26: string;
            __Unused27: string;
            __Unused28: string;
            __Unused29: string;
            __Unused30: string;
            __Unused31: string;
            __Unused32: string;
            __Unused33: string;
            __Unused34: string;
            __Unused35: string;
            __Unused36: string;
            __Unused37: string;
            __Unused38: string;
            __Unused39: string;
            TimeRelease: string;
        };
    };
    /**
     * Lookup160: frame_support::dispatch::RawOrigin<sp_core::crypto::AccountId32>
     **/
    FrameSupportDispatchRawOrigin: {
        _enum: {
            Root: string;
            Signed: string;
            None: string;
        };
    };
    /**
     * Lookup161: pallet_collective::RawOrigin<sp_core::crypto::AccountId32, I>
     **/
    PalletCollectiveRawOrigin: {
        _enum: {
            Members: string;
            Member: string;
            _Phantom: string;
        };
    };
    /**
     * Lookup163: pallet_time_release::module::Origin<frequency_runtime::Runtime>
     **/
    PalletTimeReleaseModuleOrigin: {
        _enum: {
            TimeRelease: string;
        };
    };
    /**
     * Lookup164: frequency_runtime::Runtime
     **/
    FrequencyRuntimeRuntime: string;
    /**
     * Lookup165: pallet_balances::pallet::Call<T, I>
     **/
    PalletBalancesCall: {
        _enum: {
            transfer_allow_death: {
                dest: string;
                value: string;
            };
            __Unused1: string;
            force_transfer: {
                source: string;
                dest: string;
                value: string;
            };
            transfer_keep_alive: {
                dest: string;
                value: string;
            };
            transfer_all: {
                dest: string;
                keepAlive: string;
            };
            force_unreserve: {
                who: string;
                amount: string;
            };
            upgrade_accounts: {
                who: string;
            };
            __Unused7: string;
            force_set_balance: {
                who: string;
                newFree: string;
            };
            force_adjust_total_issuance: {
                direction: string;
                delta: string;
            };
            burn: {
                value: string;
                keepAlive: string;
            };
        };
    };
    /**
     * Lookup166: pallet_balances::types::AdjustmentDirection
     **/
    PalletBalancesAdjustmentDirection: {
        _enum: string[];
    };
    /**
     * Lookup167: pallet_collective::pallet::Call<T, I>
     **/
    PalletCollectiveCall: {
        _enum: {
            set_members: {
                newMembers: string;
                prime: string;
                oldCount: string;
            };
            execute: {
                proposal: string;
                lengthBound: string;
            };
            propose: {
                threshold: string;
                proposal: string;
                lengthBound: string;
            };
            vote: {
                proposal: string;
                index: string;
                approve: string;
            };
            __Unused4: string;
            disapprove_proposal: {
                proposalHash: string;
            };
            close: {
                proposalHash: string;
                index: string;
                proposalWeightBound: string;
                lengthBound: string;
            };
            kill: {
                proposalHash: string;
            };
            release_proposal_cost: {
                proposalHash: string;
            };
        };
    };
    /**
     * Lookup169: pallet_treasury::pallet::Call<T, I>
     **/
    PalletTreasuryCall: {
        _enum: {
            propose_spend: {
                value: string;
                beneficiary: string;
            };
            reject_proposal: {
                proposalId: string;
            };
            approve_proposal: {
                proposalId: string;
            };
            spend_local: {
                amount: string;
                beneficiary: string;
            };
            remove_approval: {
                proposalId: string;
            };
            spend: {
                assetKind: string;
                amount: string;
                beneficiary: string;
                validFrom: string;
            };
            payout: {
                index: string;
            };
            check_status: {
                index: string;
            };
            void_spend: {
                index: string;
            };
        };
    };
    /**
     * Lookup170: pallet_collator_selection::pallet::Call<T>
     **/
    PalletCollatorSelectionCall: {
        _enum: {
            set_invulnerables: {
                _alias: {
                    new_: string;
                };
                new_: string;
            };
            set_desired_candidates: {
                max: string;
            };
            set_candidacy_bond: {
                bond: string;
            };
            register_as_candidate: string;
            leave_intent: string;
            add_invulnerable: {
                who: string;
            };
            remove_invulnerable: {
                who: string;
            };
            update_bond: {
                newDeposit: string;
            };
            take_candidate_slot: {
                deposit: string;
                target: string;
            };
        };
    };
    /**
     * Lookup171: pallet_session::pallet::Call<T>
     **/
    PalletSessionCall: {
        _enum: {
            set_keys: {
                _alias: {
                    keys_: string;
                };
                keys_: string;
                proof: string;
            };
            purge_keys: string;
        };
    };
    /**
     * Lookup172: frequency_runtime::SessionKeys
     **/
    FrequencyRuntimeSessionKeys: {
        aura: string;
    };
    /**
     * Lookup173: sp_consensus_aura::sr25519::app_sr25519::Public
     **/
    SpConsensusAuraSr25519AppSr25519Public: string;
    /**
     * Lookup174: pallet_multisig::pallet::Call<T>
     **/
    PalletMultisigCall: {
        _enum: {
            as_multi_threshold_1: {
                otherSignatories: string;
                call: string;
            };
            as_multi: {
                threshold: string;
                otherSignatories: string;
                maybeTimepoint: string;
                call: string;
                maxWeight: string;
            };
            approve_as_multi: {
                threshold: string;
                otherSignatories: string;
                maybeTimepoint: string;
                callHash: string;
                maxWeight: string;
            };
            cancel_as_multi: {
                threshold: string;
                otherSignatories: string;
                timepoint: string;
                callHash: string;
            };
            poke_deposit: {
                threshold: string;
                otherSignatories: string;
                callHash: string;
            };
        };
    };
    /**
     * Lookup176: pallet_time_release::module::Call<T>
     **/
    PalletTimeReleaseModuleCall: {
        _enum: {
            claim: string;
            transfer: {
                dest: string;
                schedule: string;
            };
            update_release_schedules: {
                who: string;
                releaseSchedules: string;
            };
            claim_for: {
                dest: string;
            };
            schedule_named_transfer: {
                id: string;
                dest: string;
                schedule: string;
                when: string;
            };
            execute_scheduled_named_transfer: {
                id: string;
                dest: string;
                schedule: string;
            };
            cancel_scheduled_named_transfer: {
                id: string;
            };
        };
    };
    /**
     * Lookup178: pallet_proxy::pallet::Call<T>
     **/
    PalletProxyCall: {
        _enum: {
            proxy: {
                real: string;
                forceProxyType: string;
                call: string;
            };
            add_proxy: {
                delegate: string;
                proxyType: string;
                delay: string;
            };
            remove_proxy: {
                delegate: string;
                proxyType: string;
                delay: string;
            };
            remove_proxies: string;
            create_pure: {
                proxyType: string;
                delay: string;
                index: string;
            };
            kill_pure: {
                spawner: string;
                proxyType: string;
                index: string;
                height: string;
                extIndex: string;
            };
            announce: {
                real: string;
                callHash: string;
            };
            remove_announcement: {
                real: string;
                callHash: string;
            };
            reject_announcement: {
                delegate: string;
                callHash: string;
            };
            proxy_announced: {
                delegate: string;
                real: string;
                forceProxyType: string;
                call: string;
            };
            poke_deposit: string;
        };
    };
    /**
     * Lookup180: pallet_msa::pallet::Call<T>
     **/
    PalletMsaCall: {
        _enum: {
            create: string;
            create_sponsored_account_with_delegation: {
                delegatorKey: string;
                proof: string;
                addProviderPayload: string;
            };
            create_provider: {
                providerName: string;
            };
            grant_delegation: {
                delegatorKey: string;
                proof: string;
                addProviderPayload: string;
            };
            revoke_delegation_by_delegator: {
                providerMsaId: string;
            };
            add_public_key_to_msa: {
                msaOwnerPublicKey: string;
                msaOwnerProof: string;
                newKeyOwnerProof: string;
                addKeyPayload: string;
            };
            delete_msa_public_key: {
                publicKeyToDelete: string;
            };
            revoke_delegation_by_provider: {
                delegator: string;
            };
            __Unused8: string;
            __Unused9: string;
            retire_msa: string;
            propose_to_be_provider: {
                providerName: string;
            };
            create_provider_via_governance: {
                providerKey: string;
                providerName: string;
            };
            reindex_offchain: {
                event: string;
            };
            withdraw_tokens: {
                msaOwnerPublicKey: string;
                msaOwnerProof: string;
                authorizationPayload: string;
            };
            add_recovery_commitment: {
                msaOwnerKey: string;
                proof: string;
                payload: string;
            };
            approve_recovery_provider: {
                providerKey: string;
            };
            remove_recovery_provider: {
                provider: string;
            };
            recover_account: {
                intermediaryHashA: string;
                intermediaryHashB: string;
                newControlKeyProof: string;
                addKeyPayload: string;
            };
        };
    };
    /**
     * Lookup181: sp_runtime::MultiSignature
     **/
    SpRuntimeMultiSignature: {
        _enum: {
            Ed25519: string;
            Sr25519: string;
            Ecdsa: string;
        };
    };
    /**
     * Lookup184: pallet_msa::types::AddProvider
     **/
    PalletMsaAddProvider: {
        authorizedMsaId: string;
        schemaIds: string;
        expiration: string;
    };
    /**
     * Lookup186: pallet_msa::types::AddKeyData<T>
     **/
    PalletMsaAddKeyData: {
        msaId: string;
        expiration: string;
        newPublicKey: string;
    };
    /**
     * Lookup187: pallet_msa::offchain_storage::OffchainReplayEvent<T>
     **/
    PalletMsaOffchainStorageOffchainReplayEvent: {
        _enum: {
            MsaPallet: string;
        };
    };
    /**
     * Lookup188: pallet_msa::offchain_storage::MsaOffchainReplayEvent<T>
     **/
    PalletMsaOffchainStorageMsaOffchainReplayEvent: {
        _enum: {
            KeyReIndex: {
                msaId: string;
                indexKey: string;
            };
        };
    };
    /**
     * Lookup189: pallet_msa::types::AuthorizedKeyData<T>
     **/
    PalletMsaAuthorizedKeyData: {
        discriminant: string;
        msaId: string;
        expiration: string;
        authorizedPublicKey: string;
    };
    /**
     * Lookup190: pallet_msa::types::PayloadTypeDiscriminator
     **/
    PalletMsaPayloadTypeDiscriminator: {
        _enum: string[];
    };
    /**
     * Lookup191: pallet_msa::types::RecoveryCommitmentPayload<T>
     **/
    PalletMsaRecoveryCommitmentPayload: {
        discriminant: string;
        recoveryCommitment: string;
        expiration: string;
    };
    /**
     * Lookup192: pallet_messages::pallet::Call<T>
     **/
    PalletMessagesCall: {
        _enum: {
            add_ipfs_message: {
                schemaId: string;
                cid: string;
                payloadLength: string;
            };
            add_onchain_message: {
                onBehalfOf: string;
                schemaId: string;
                payload: string;
            };
        };
    };
    /**
     * Lookup195: pallet_schemas::pallet::Call<T>
     **/
    PalletSchemasCall: {
        _enum: {
            __Unused0: string;
            set_max_schema_model_bytes: {
                maxSize: string;
            };
            __Unused2: string;
            __Unused3: string;
            __Unused4: string;
            propose_to_create_schema_v2: {
                model: string;
                modelType: string;
                payloadLocation: string;
                settings: string;
                schemaName: string;
            };
            create_schema_via_governance_v2: {
                creatorKey: string;
                model: string;
                modelType: string;
                payloadLocation: string;
                settings: string;
                schemaName: string;
            };
            create_schema_v3: {
                model: string;
                modelType: string;
                payloadLocation: string;
                settings: string;
                schemaName: string;
            };
            propose_to_create_schema_name: {
                schemaId: string;
                schemaName: string;
            };
            create_schema_name_via_governance: {
                schemaId: string;
                schemaName: string;
            };
        };
    };
    /**
     * Lookup197: common_primitives::schema::ModelType
     **/
    CommonPrimitivesSchemaModelType: {
        _enum: string[];
    };
    /**
     * Lookup198: common_primitives::schema::PayloadLocation
     **/
    CommonPrimitivesSchemaPayloadLocation: {
        _enum: string[];
    };
    /**
     * Lookup200: common_primitives::schema::SchemaSetting
     **/
    CommonPrimitivesSchemaSchemaSetting: {
        _enum: string[];
    };
    /**
     * Lookup204: pallet_stateful_storage::pallet::Call<T>
     **/
    PalletStatefulStorageCall: {
        _enum: {
            apply_item_actions: {
                stateOwnerMsaId: string;
                schemaId: string;
                targetHash: string;
                actions: string;
            };
            upsert_page: {
                stateOwnerMsaId: string;
                schemaId: string;
                pageId: string;
                targetHash: string;
                payload: string;
            };
            delete_page: {
                stateOwnerMsaId: string;
                schemaId: string;
                pageId: string;
                targetHash: string;
            };
            __Unused3: string;
            __Unused4: string;
            __Unused5: string;
            apply_item_actions_with_signature_v2: {
                delegatorKey: string;
                proof: string;
                payload: string;
            };
            upsert_page_with_signature_v2: {
                delegatorKey: string;
                proof: string;
                payload: string;
            };
            delete_page_with_signature_v2: {
                delegatorKey: string;
                proof: string;
                payload: string;
            };
        };
    };
    /**
     * Lookup206: pallet_stateful_storage::types::ItemAction<DataSize>
     **/
    PalletStatefulStorageItemAction: {
        _enum: {
            Add: {
                data: string;
            };
            Delete: {
                index: string;
            };
        };
    };
    /**
     * Lookup210: pallet_stateful_storage::types::ItemizedSignaturePayloadV2<T>
     **/
    PalletStatefulStorageItemizedSignaturePayloadV2: {
        schemaId: string;
        targetHash: string;
        expiration: string;
        actions: string;
    };
    /**
     * Lookup211: pallet_stateful_storage::types::PaginatedUpsertSignaturePayloadV2<T>
     **/
    PalletStatefulStoragePaginatedUpsertSignaturePayloadV2: {
        schemaId: string;
        pageId: string;
        targetHash: string;
        expiration: string;
        payload: string;
    };
    /**
     * Lookup212: pallet_stateful_storage::types::PaginatedDeleteSignaturePayloadV2<T>
     **/
    PalletStatefulStoragePaginatedDeleteSignaturePayloadV2: {
        schemaId: string;
        pageId: string;
        targetHash: string;
        expiration: string;
    };
    /**
     * Lookup213: pallet_capacity::pallet::Call<T>
     **/
    PalletCapacityCall: {
        _enum: {
            stake: {
                target: string;
                amount: string;
            };
            withdraw_unstaked: string;
            unstake: {
                target: string;
                requestedAmount: string;
            };
            set_epoch_length: {
                length: string;
            };
            change_staking_target: {
                from: string;
                to: string;
                amount: string;
            };
            provider_boost: {
                target: string;
                amount: string;
            };
            claim_staking_rewards: string;
        };
    };
    /**
     * Lookup214: pallet_frequency_tx_payment::pallet::Call<T>
     **/
    PalletFrequencyTxPaymentCall: {
        _enum: {
            pay_with_capacity: {
                call: string;
            };
            pay_with_capacity_batch_all: {
                calls: string;
            };
        };
    };
    /**
     * Lookup215: pallet_handles::pallet::Call<T>
     **/
    PalletHandlesCall: {
        _enum: {
            claim_handle: {
                msaOwnerKey: string;
                proof: string;
                payload: string;
            };
            retire_handle: string;
            change_handle: {
                msaOwnerKey: string;
                proof: string;
                payload: string;
            };
        };
    };
    /**
     * Lookup216: common_primitives::handles::ClaimHandlePayload<BlockNumber>
     **/
    CommonPrimitivesHandlesClaimHandlePayload: {
        baseHandle: string;
        expiration: string;
    };
    /**
     * Lookup217: pallet_passkey::module::Call<T>
     **/
    PalletPasskeyModuleCall: {
        _enum: {
            proxy: {
                payload: string;
            };
            proxy_v2: {
                payload: string;
            };
        };
    };
    /**
     * Lookup218: pallet_passkey::types::PasskeyPayload<T>
     **/
    PalletPasskeyPasskeyPayload: {
        passkeyPublicKey: string;
        verifiablePasskeySignature: string;
        passkeyCall: string;
    };
    /**
     * Lookup219: pallet_passkey::types::PasskeyPublicKey
     **/
    PalletPasskeyPasskeyPublicKey: string;
    /**
     * Lookup221: pallet_passkey::types::VerifiablePasskeySignature
     **/
    PalletPasskeyVerifiablePasskeySignature: {
        signature: string;
        authenticatorData: string;
        clientDataJson: string;
    };
    /**
     * Lookup225: pallet_passkey::types::PasskeyCall<T>
     **/
    PalletPasskeyPasskeyCall: {
        accountId: string;
        accountNonce: string;
        accountOwnershipProof: string;
        call: string;
    };
    /**
     * Lookup226: pallet_passkey::types::PasskeyPayloadV2<T>
     **/
    PalletPasskeyPasskeyPayloadV2: {
        passkeyPublicKey: string;
        verifiablePasskeySignature: string;
        accountOwnershipProof: string;
        passkeyCall: string;
    };
    /**
     * Lookup227: pallet_passkey::types::PasskeyCallV2<T>
     **/
    PalletPasskeyPasskeyCallV2: {
        accountId: string;
        accountNonce: string;
        call: string;
    };
    /**
     * Lookup228: pallet_sudo::pallet::Error<T>
     **/
    PalletSudoError: {
        _enum: string[];
    };
    /**
     * Lookup229: pallet_preimage::OldRequestStatus<sp_core::crypto::AccountId32, Balance>
     **/
    PalletPreimageOldRequestStatus: {
        _enum: {
            Unrequested: {
                deposit: string;
                len: string;
            };
            Requested: {
                deposit: string;
                count: string;
                len: string;
            };
        };
    };
    /**
     * Lookup232: pallet_preimage::RequestStatus<sp_core::crypto::AccountId32, frame_support::traits::tokens::fungible::HoldConsideration<A, F, R, D, Fp>>
     **/
    PalletPreimageRequestStatus: {
        _enum: {
            Unrequested: {
                ticket: string;
                len: string;
            };
            Requested: {
                maybeTicket: string;
                count: string;
                maybeLen: string;
            };
        };
    };
    /**
     * Lookup238: pallet_preimage::pallet::Error<T>
     **/
    PalletPreimageError: {
        _enum: string[];
    };
    /**
     * Lookup244: pallet_democracy::types::ReferendumInfo<BlockNumber, frame_support::traits::preimages::Bounded<frequency_runtime::RuntimeCall, sp_runtime::traits::BlakeTwo256>, Balance>
     **/
    PalletDemocracyReferendumInfo: {
        _enum: {
            Ongoing: string;
            Finished: {
                approved: string;
                end: string;
            };
        };
    };
    /**
     * Lookup245: pallet_democracy::types::ReferendumStatus<BlockNumber, frame_support::traits::preimages::Bounded<frequency_runtime::RuntimeCall, sp_runtime::traits::BlakeTwo256>, Balance>
     **/
    PalletDemocracyReferendumStatus: {
        end: string;
        proposal: string;
        threshold: string;
        delay: string;
        tally: string;
    };
    /**
     * Lookup246: pallet_democracy::types::Tally<Balance>
     **/
    PalletDemocracyTally: {
        ayes: string;
        nays: string;
        turnout: string;
    };
    /**
     * Lookup247: pallet_democracy::vote::Voting<Balance, sp_core::crypto::AccountId32, BlockNumber, MaxVotes>
     **/
    PalletDemocracyVoteVoting: {
        _enum: {
            Direct: {
                votes: string;
                delegations: string;
                prior: string;
            };
            Delegating: {
                balance: string;
                target: string;
                conviction: string;
                delegations: string;
                prior: string;
            };
        };
    };
    /**
     * Lookup251: pallet_democracy::types::Delegations<Balance>
     **/
    PalletDemocracyDelegations: {
        votes: string;
        capital: string;
    };
    /**
     * Lookup252: pallet_democracy::vote::PriorLock<BlockNumber, Balance>
     **/
    PalletDemocracyVotePriorLock: string;
    /**
     * Lookup255: pallet_democracy::pallet::Error<T>
     **/
    PalletDemocracyError: {
        _enum: string[];
    };
    /**
     * Lookup258: pallet_scheduler::Scheduled<Name, frame_support::traits::preimages::Bounded<frequency_runtime::RuntimeCall, sp_runtime::traits::BlakeTwo256>, BlockNumber, frequency_runtime::OriginCaller, sp_core::crypto::AccountId32>
     **/
    PalletSchedulerScheduled: {
        maybeId: string;
        priority: string;
        call: string;
        maybePeriodic: string;
        origin: string;
    };
    /**
     * Lookup260: pallet_scheduler::RetryConfig<Period>
     **/
    PalletSchedulerRetryConfig: {
        totalRetries: string;
        remaining: string;
        period: string;
    };
    /**
     * Lookup261: pallet_scheduler::pallet::Error<T>
     **/
    PalletSchedulerError: {
        _enum: string[];
    };
    /**
     * Lookup262: pallet_utility::pallet::Error<T>
     **/
    PalletUtilityError: {
        _enum: string[];
    };
    /**
     * Lookup264: pallet_balances::types::BalanceLock<Balance>
     **/
    PalletBalancesBalanceLock: {
        id: string;
        amount: string;
        reasons: string;
    };
    /**
     * Lookup265: pallet_balances::types::Reasons
     **/
    PalletBalancesReasons: {
        _enum: string[];
    };
    /**
     * Lookup268: pallet_balances::types::ReserveData<ReserveIdentifier, Balance>
     **/
    PalletBalancesReserveData: {
        id: string;
        amount: string;
    };
    /**
     * Lookup271: frame_support::traits::tokens::misc::IdAmount<frequency_runtime::RuntimeHoldReason, Balance>
     **/
    FrameSupportTokensMiscIdAmountRuntimeHoldReason: {
        id: string;
        amount: string;
    };
    /**
     * Lookup272: frequency_runtime::RuntimeHoldReason
     **/
    FrequencyRuntimeRuntimeHoldReason: {
        _enum: {
            __Unused0: string;
            __Unused1: string;
            __Unused2: string;
            __Unused3: string;
            __Unused4: string;
            Preimage: string;
            __Unused6: string;
            __Unused7: string;
            __Unused8: string;
            __Unused9: string;
            __Unused10: string;
            __Unused11: string;
            __Unused12: string;
            __Unused13: string;
            __Unused14: string;
            __Unused15: string;
            __Unused16: string;
            __Unused17: string;
            __Unused18: string;
            __Unused19: string;
            __Unused20: string;
            __Unused21: string;
            __Unused22: string;
            __Unused23: string;
            __Unused24: string;
            __Unused25: string;
            __Unused26: string;
            __Unused27: string;
            __Unused28: string;
            __Unused29: string;
            __Unused30: string;
            __Unused31: string;
            __Unused32: string;
            __Unused33: string;
            __Unused34: string;
            __Unused35: string;
            __Unused36: string;
            __Unused37: string;
            __Unused38: string;
            __Unused39: string;
            TimeRelease: string;
        };
    };
    /**
     * Lookup273: pallet_preimage::pallet::HoldReason
     **/
    PalletPreimageHoldReason: {
        _enum: string[];
    };
    /**
     * Lookup274: pallet_time_release::module::HoldReason
     **/
    PalletTimeReleaseModuleHoldReason: {
        _enum: string[];
    };
    /**
     * Lookup277: frame_support::traits::tokens::misc::IdAmount<frequency_runtime::RuntimeFreezeReason, Balance>
     **/
    FrameSupportTokensMiscIdAmountRuntimeFreezeReason: {
        id: string;
        amount: string;
    };
    /**
     * Lookup278: frequency_runtime::RuntimeFreezeReason
     **/
    FrequencyRuntimeRuntimeFreezeReason: {
        _enum: {
            __Unused0: string;
            __Unused1: string;
            __Unused2: string;
            __Unused3: string;
            __Unused4: string;
            __Unused5: string;
            __Unused6: string;
            __Unused7: string;
            __Unused8: string;
            __Unused9: string;
            __Unused10: string;
            __Unused11: string;
            __Unused12: string;
            __Unused13: string;
            __Unused14: string;
            __Unused15: string;
            __Unused16: string;
            __Unused17: string;
            __Unused18: string;
            __Unused19: string;
            __Unused20: string;
            __Unused21: string;
            __Unused22: string;
            __Unused23: string;
            __Unused24: string;
            __Unused25: string;
            __Unused26: string;
            __Unused27: string;
            __Unused28: string;
            __Unused29: string;
            __Unused30: string;
            __Unused31: string;
            __Unused32: string;
            __Unused33: string;
            __Unused34: string;
            __Unused35: string;
            __Unused36: string;
            __Unused37: string;
            __Unused38: string;
            __Unused39: string;
            TimeRelease: string;
            __Unused41: string;
            __Unused42: string;
            __Unused43: string;
            __Unused44: string;
            __Unused45: string;
            __Unused46: string;
            __Unused47: string;
            __Unused48: string;
            __Unused49: string;
            __Unused50: string;
            __Unused51: string;
            __Unused52: string;
            __Unused53: string;
            __Unused54: string;
            __Unused55: string;
            __Unused56: string;
            __Unused57: string;
            __Unused58: string;
            __Unused59: string;
            __Unused60: string;
            __Unused61: string;
            __Unused62: string;
            __Unused63: string;
            Capacity: string;
        };
    };
    /**
     * Lookup279: pallet_time_release::module::FreezeReason
     **/
    PalletTimeReleaseModuleFreezeReason: {
        _enum: string[];
    };
    /**
     * Lookup280: pallet_capacity::pallet::FreezeReason
     **/
    PalletCapacityFreezeReason: {
        _enum: string[];
    };
    /**
     * Lookup282: pallet_balances::pallet::Error<T, I>
     **/
    PalletBalancesError: {
        _enum: string[];
    };
    /**
     * Lookup283: pallet_transaction_payment::Releases
     **/
    PalletTransactionPaymentReleases: {
        _enum: string[];
    };
    /**
     * Lookup286: pallet_collective::Votes<sp_core::crypto::AccountId32, BlockNumber>
     **/
    PalletCollectiveVotes: {
        index: string;
        threshold: string;
        ayes: string;
        nays: string;
        end: string;
    };
    /**
     * Lookup287: pallet_collective::pallet::Error<T, I>
     **/
    PalletCollectiveError: {
        _enum: string[];
    };
    /**
     * Lookup289: pallet_treasury::Proposal<sp_core::crypto::AccountId32, Balance>
     **/
    PalletTreasuryProposal: {
        proposer: string;
        value: string;
        beneficiary: string;
        bond: string;
    };
    /**
     * Lookup292: pallet_treasury::SpendStatus<AssetKind, AssetBalance, sp_core::crypto::AccountId32, BlockNumber, PaymentId>
     **/
    PalletTreasurySpendStatus: {
        assetKind: string;
        amount: string;
        beneficiary: string;
        validFrom: string;
        expireAt: string;
        status: string;
    };
    /**
     * Lookup293: pallet_treasury::PaymentState<Id>
     **/
    PalletTreasuryPaymentState: {
        _enum: {
            Pending: string;
            Attempted: {
                id: string;
            };
            Failed: string;
        };
    };
    /**
     * Lookup296: frame_support::PalletId
     **/
    FrameSupportPalletId: string;
    /**
     * Lookup297: pallet_treasury::pallet::Error<T, I>
     **/
    PalletTreasuryError: {
        _enum: string[];
    };
    /**
     * Lookup300: pallet_collator_selection::pallet::CandidateInfo<sp_core::crypto::AccountId32, Balance>
     **/
    PalletCollatorSelectionCandidateInfo: {
        who: string;
        deposit: string;
    };
    /**
     * Lookup302: pallet_collator_selection::pallet::Error<T>
     **/
    PalletCollatorSelectionError: {
        _enum: string[];
    };
    /**
     * Lookup310: sp_core::crypto::KeyTypeId
     **/
    SpCoreCryptoKeyTypeId: string;
    /**
     * Lookup311: pallet_session::pallet::Error<T>
     **/
    PalletSessionError: {
        _enum: string[];
    };
    /**
     * Lookup317: pallet_multisig::Multisig<BlockNumber, Balance, sp_core::crypto::AccountId32, MaxApprovals>
     **/
    PalletMultisigMultisig: {
        when: string;
        deposit: string;
        depositor: string;
        approvals: string;
    };
    /**
     * Lookup318: pallet_multisig::pallet::Error<T>
     **/
    PalletMultisigError: {
        _enum: string[];
    };
    /**
     * Lookup320: pallet_time_release::module::Error<T>
     **/
    PalletTimeReleaseModuleError: {
        _enum: string[];
    };
    /**
     * Lookup323: pallet_proxy::ProxyDefinition<sp_core::crypto::AccountId32, common_runtime::proxy::ProxyType, BlockNumber>
     **/
    PalletProxyProxyDefinition: {
        delegate: string;
        proxyType: string;
        delay: string;
    };
    /**
     * Lookup327: pallet_proxy::Announcement<sp_core::crypto::AccountId32, primitive_types::H256, BlockNumber>
     **/
    PalletProxyAnnouncement: {
        real: string;
        callHash: string;
        height: string;
    };
    /**
     * Lookup329: pallet_proxy::pallet::Error<T>
     **/
    PalletProxyError: {
        _enum: string[];
    };
    /**
     * Lookup331: common_primitives::msa::Delegation<SchemaId, BlockNumber, MaxSchemaGrantsPerDelegation>
     **/
    CommonPrimitivesMsaDelegation: {
        revokedAt: string;
        schemaPermissions: string;
    };
    /**
     * Lookup336: common_primitives::msa::ProviderRegistryEntry<T>
     **/
    CommonPrimitivesMsaProviderRegistryEntry: {
        providerName: string;
    };
    /**
     * Lookup339: common_primitives::msa::SignatureRegistryPointer<BlockNumber>
     **/
    CommonPrimitivesMsaSignatureRegistryPointer: {
        newest: string;
        newestExpiresAt: string;
        oldest: string;
        count: string;
    };
    /**
     * Lookup340: pallet_msa::pallet::Error<T>
     **/
    PalletMsaError: {
        _enum: string[];
    };
    /**
     * Lookup342: pallet_messages::types::Message<MaxDataSize>
     **/
    PalletMessagesMessage: {
        payload: string;
        providerMsaId: string;
        msaId: string;
    };
    /**
     * Lookup344: pallet_messages::pallet::Error<T>
     **/
    PalletMessagesError: {
        _enum: string[];
    };
    /**
     * Lookup345: pallet_schemas::types::SchemaInfo
     **/
    PalletSchemasSchemaInfo: {
        modelType: string;
        payloadLocation: string;
        settings: string;
        hasName: string;
    };
    /**
     * Lookup350: pallet_schemas::types::SchemaVersionId
     **/
    PalletSchemasSchemaVersionId: {
        ids: string;
    };
    /**
     * Lookup352: pallet_schemas::pallet::Error<T>
     **/
    PalletSchemasError: {
        _enum: string[];
    };
    /**
     * Lookup353: pallet_stateful_storage::pallet::Error<T>
     **/
    PalletStatefulStorageError: {
        _enum: string[];
    };
    /**
     * Lookup354: pallet_capacity::types::StakingDetails<T>
     **/
    PalletCapacityStakingDetails: {
        active: string;
        stakingType: string;
    };
    /**
     * Lookup355: pallet_capacity::types::StakingType
     **/
    PalletCapacityStakingType: {
        _enum: string[];
    };
    /**
     * Lookup357: pallet_capacity::types::StakingTargetDetails<Balance>
     **/
    PalletCapacityStakingTargetDetails: {
        amount: string;
        capacity: string;
    };
    /**
     * Lookup358: pallet_capacity::types::CapacityDetails<Balance, EpochNumber>
     **/
    PalletCapacityCapacityDetails: {
        remainingCapacity: string;
        totalTokensStaked: string;
        totalCapacityIssued: string;
        lastReplenishedEpoch: string;
    };
    /**
     * Lookup359: pallet_capacity::types::EpochInfo<BlockNumber>
     **/
    PalletCapacityEpochInfo: {
        epochStart: string;
    };
    /**
     * Lookup361: pallet_capacity::types::UnlockChunk<Balance, EpochNumber>
     **/
    PalletCapacityUnlockChunk: {
        value: string;
        thawAt: string;
    };
    /**
     * Lookup363: pallet_capacity::types::RetargetInfo<T>
     **/
    PalletCapacityRetargetInfo: {
        retargetCount: string;
        lastRetargetAt: string;
    };
    /**
     * Lookup364: pallet_capacity::types::RewardEraInfo<RewardEra, BlockNumber>
     **/
    PalletCapacityRewardEraInfo: {
        eraIndex: string;
        startedAt: string;
    };
    /**
     * Lookup365: pallet_capacity::types::RewardPoolHistoryChunk<T>
     **/
    PalletCapacityRewardPoolHistoryChunk: string;
    /**
     * Lookup370: pallet_capacity::types::ProviderBoostHistory<T>
     **/
    PalletCapacityProviderBoostHistory: string;
    /**
     * Lookup372: pallet_capacity::pallet::Error<T>
     **/
    PalletCapacityError: {
        _enum: string[];
    };
    /**
     * Lookup373: pallet_frequency_tx_payment::pallet::Error<T>
     **/
    PalletFrequencyTxPaymentError: {
        _enum: string[];
    };
    /**
     * Lookup378: pallet_handles::pallet::Error<T>
     **/
    PalletHandlesError: {
        _enum: string[];
    };
    /**
     * Lookup379: pallet_passkey::module::Error<T>
     **/
    PalletPasskeyModuleError: {
        _enum: string[];
    };
    /**
     * Lookup380: common_primitives::signatures::UnifiedSignature
     **/
    CommonPrimitivesSignaturesUnifiedSignature: {
        _enum: {
            Ed25519: string;
            Sr25519: string;
            Ecdsa: string;
        };
    };
    /**
     * Lookup381: cumulus_pallet_weight_reclaim::StorageWeightReclaim<T, S>
     **/
    CumulusPalletWeightReclaimStorageWeightReclaim: string;
    /**
     * Lookup383: frame_system::extensions::check_non_zero_sender::CheckNonZeroSender<T>
     **/
    FrameSystemExtensionsCheckNonZeroSender: string;
    /**
     * Lookup385: frame_system::extensions::check_spec_version::CheckSpecVersion<T>
     **/
    FrameSystemExtensionsCheckSpecVersion: string;
    /**
     * Lookup386: frame_system::extensions::check_tx_version::CheckTxVersion<T>
     **/
    FrameSystemExtensionsCheckTxVersion: string;
    /**
     * Lookup387: frame_system::extensions::check_genesis::CheckGenesis<T>
     **/
    FrameSystemExtensionsCheckGenesis: string;
    /**
     * Lookup390: sp_runtime::traits::transaction_extension::as_transaction_extension::AsTransactionExtension<common_runtime::extensions::check_nonce::CheckNonce<T>>
     **/
    SpRuntimeTransactionExtensionAsTransactionExtensionCheckNonce: string;
    /**
     * Lookup391: common_runtime::extensions::check_nonce::CheckNonce<T>
     **/
    CommonRuntimeExtensionsCheckNonce: string;
    /**
     * Lookup392: sp_runtime::traits::transaction_extension::as_transaction_extension::AsTransactionExtension<pallet_frequency_tx_payment::ChargeFrqTransactionPayment<T>>
     **/
    SpRuntimeTransactionExtensionAsTransactionExtensionChargeFrqTransactionPayment: string;
    /**
     * Lookup393: pallet_frequency_tx_payment::ChargeFrqTransactionPayment<T>
     **/
    PalletFrequencyTxPaymentChargeFrqTransactionPayment: string;
    /**
     * Lookup394: sp_runtime::traits::transaction_extension::as_transaction_extension::AsTransactionExtension<pallet_msa::CheckFreeExtrinsicUse<T>>
     **/
    SpRuntimeTransactionExtensionAsTransactionExtensionCheckFreeExtrinsicUse: string;
    /**
     * Lookup395: pallet_msa::CheckFreeExtrinsicUse<T>
     **/
    PalletMsaCheckFreeExtrinsicUse: string;
    /**
     * Lookup396: sp_runtime::traits::transaction_extension::as_transaction_extension::AsTransactionExtension<pallet_handles::handles_signed_extension::HandlesSignedExtension<T>>
     **/
    SpRuntimeTransactionExtensionAsTransactionExtensionHandlesSignedExtension: string;
    /**
     * Lookup397: pallet_handles::handles_signed_extension::HandlesSignedExtension<T>
     **/
    PalletHandlesHandlesSignedExtension: string;
    /**
     * Lookup398: frame_metadata_hash_extension::CheckMetadataHash<T>
     **/
    FrameMetadataHashExtensionCheckMetadataHash: {
        mode: string;
    };
    /**
     * Lookup399: frame_metadata_hash_extension::Mode
     **/
    FrameMetadataHashExtensionMode: {
        _enum: string[];
    };
    /**
     * Lookup400: frame_system::extensions::check_weight::CheckWeight<T>
     **/
    FrameSystemExtensionsCheckWeight: string;
    /**
     * Lookup402: sp_runtime::generic::block::Block<sp_runtime::generic::header::Header<Number, Hash>, sp_runtime::generic::unchecked_extrinsic::UncheckedExtrinsic<sp_runtime::multiaddress::MultiAddress<sp_core::crypto::AccountId32, AccountIndex>, frequency_runtime::RuntimeCall, common_primitives::signatures::UnifiedSignature, cumulus_pallet_weight_reclaim::StorageWeightReclaim<T, S>>>
     **/
    SpRuntimeBlock: {
        header: string;
        extrinsics: string;
    };
    /**
     * Lookup403: sp_runtime::generic::header::Header<Number, Hash>
     **/
    SpRuntimeHeader: {
        parentHash: string;
        number: string;
        stateRoot: string;
        extrinsicsRoot: string;
        digest: string;
    };
    /**
     * Lookup406: sp_runtime::ExtrinsicInclusionMode
     **/
    SpRuntimeExtrinsicInclusionMode: {
        _enum: string[];
    };
    /**
     * Lookup410: sp_runtime::transaction_validity::TransactionValidityError
     **/
    SpRuntimeTransactionValidityTransactionValidityError: {
        _enum: {
            Invalid: string;
            Unknown: string;
        };
    };
    /**
     * Lookup411: sp_runtime::transaction_validity::InvalidTransaction
     **/
    SpRuntimeTransactionValidityInvalidTransaction: {
        _enum: {
            Call: string;
            Payment: string;
            Future: string;
            Stale: string;
            BadProof: string;
            AncientBirthBlock: string;
            ExhaustsResources: string;
            Custom: string;
            BadMandatory: string;
            MandatoryValidation: string;
            BadSigner: string;
            IndeterminateImplicit: string;
            UnknownOrigin: string;
        };
    };
    /**
     * Lookup412: sp_runtime::transaction_validity::UnknownTransaction
     **/
    SpRuntimeTransactionValidityUnknownTransaction: {
        _enum: {
            CannotLookup: string;
            NoUnsignedValidator: string;
            Custom: string;
        };
    };
    /**
     * Lookup413: sp_inherents::InherentData
     **/
    SpInherentsInherentData: {
        data: string;
    };
    /**
     * Lookup417: sp_inherents::CheckInherentsResult
     **/
    SpInherentsCheckInherentsResult: {
        okay: string;
        fatalError: string;
        errors: string;
    };
    /**
     * Lookup418: sp_runtime::transaction_validity::TransactionSource
     **/
    SpRuntimeTransactionValidityTransactionSource: {
        _enum: string[];
    };
    /**
     * Lookup420: sp_runtime::transaction_validity::ValidTransaction
     **/
    SpRuntimeTransactionValidityValidTransaction: {
        priority: string;
        requires: string;
        provides: string;
        longevity: string;
        propagate: string;
    };
    /**
     * Lookup428: pallet_transaction_payment::types::RuntimeDispatchInfo<Balance, sp_weights::weight_v2::Weight>
     **/
    PalletTransactionPaymentRuntimeDispatchInfo: {
        weight: string;
        class: string;
        partialFee: string;
    };
    /**
     * Lookup429: pallet_transaction_payment::types::FeeDetails<Balance>
     **/
    PalletTransactionPaymentFeeDetails: {
        inclusionFee: string;
        tip: string;
    };
    /**
     * Lookup431: pallet_transaction_payment::types::InclusionFee<Balance>
     **/
    PalletTransactionPaymentInclusionFee: {
        baseFee: string;
        lenFee: string;
        adjustedWeightFee: string;
    };
    /**
     * Lookup432: cumulus_primitives_core::CollationInfo
     **/
    CumulusPrimitivesCoreCollationInfo: {
        upwardMessages: string;
        horizontalMessages: string;
        newValidationCode: string;
        processedDownwardMessages: string;
        hrmpWatermark: string;
        headData: string;
    };
    /**
     * Lookup436: common_primitives::messages::MessageResponse
     **/
    CommonPrimitivesMessagesMessageResponse: {
        providerMsaId: string;
        index: string;
        blockNumber: string;
        msaId: string;
        payload: string;
        cid: string;
        payloadLength: string;
    };
    /**
     * Lookup438: common_primitives::schema::SchemaResponse
     **/
    CommonPrimitivesSchemaSchemaResponse: {
        schemaId: string;
        model: string;
        modelType: string;
        payloadLocation: string;
        settings: string;
    };
    /**
     * Lookup441: common_primitives::schema::SchemaVersionResponse
     **/
    CommonPrimitivesSchemaSchemaVersionResponse: {
        schemaName: string;
        schemaVersion: string;
        schemaId: string;
    };
    /**
     * Lookup443: common_primitives::rpc::RpcEvent
     **/
    CommonPrimitivesRpcRpcEvent: {
        phase: string;
        pallet: string;
        event: string;
        data: string;
    };
    /**
     * Lookup447: common_primitives::msa::SchemaGrant<SchemaId, BlockNumber>
     **/
    CommonPrimitivesMsaSchemaGrant: {
        schemaId: string;
        revokedAt: string;
    };
    /**
     * Lookup449: common_primitives::msa::DelegationResponse<SchemaId, BlockNumber>
     **/
    CommonPrimitivesMsaDelegationResponse: {
        providerId: string;
        permissions: string;
    };
    /**
     * Lookup450: common_primitives::msa::AccountId20Response
     **/
    CommonPrimitivesMsaAccountId20Response: {
        accountId: string;
        accountIdChecksummed: string;
    };
    /**
     * Lookup454: common_primitives::stateful_storage::PaginatedStorageResponse
     **/
    CommonPrimitivesStatefulStoragePaginatedStorageResponse: {
        pageId: string;
        msaId: string;
        schemaId: string;
        contentHash: string;
        nonce: string;
        payload: string;
    };
    /**
     * Lookup456: common_primitives::stateful_storage::ItemizedStoragePageResponse
     **/
    CommonPrimitivesStatefulStorageItemizedStoragePageResponse: {
        msaId: string;
        schemaId: string;
        contentHash: string;
        nonce: string;
        items: string;
    };
    /**
     * Lookup458: common_primitives::stateful_storage::ItemizedStorageResponse
     **/
    CommonPrimitivesStatefulStorageItemizedStorageResponse: {
        index: string;
        payload: string;
    };
    /**
     * Lookup460: common_primitives::handles::HandleResponse
     **/
    CommonPrimitivesHandlesHandleResponse: {
        baseHandle: string;
        canonicalBase: string;
        suffix: string;
    };
    /**
     * Lookup461: common_primitives::handles::PresumptiveSuffixesResponse
     **/
    CommonPrimitivesHandlesPresumptiveSuffixesResponse: {
        baseHandle: string;
        suffixes: string;
    };
    /**
     * Lookup462: common_primitives::handles::CheckHandleResponse
     **/
    CommonPrimitivesHandlesCheckHandleResponse: {
        baseHandle: string;
        canonicalBase: string;
        suffixIndex: string;
        suffixesAvailable: string;
        valid: string;
    };
    /**
     * Lookup464: common_primitives::capacity::UnclaimedRewardInfo<Balance, BlockNumber>
     **/
    CommonPrimitivesCapacityUnclaimedRewardInfo: {
        rewardEra: string;
        expiresAtBlock: string;
        stakedAmount: string;
        eligibleAmount: string;
        earnedAmount: string;
    };
    /**
     * Lookup465: frequency_runtime::RuntimeError
     **/
    FrequencyRuntimeRuntimeError: {
        _enum: {
            System: string;
            ParachainSystem: string;
            __Unused2: string;
            __Unused3: string;
            Sudo: string;
            Preimage: string;
            Democracy: string;
            __Unused7: string;
            Scheduler: string;
            Utility: string;
            Balances: string;
            __Unused11: string;
            Council: string;
            TechnicalCommittee: string;
            Treasury: string;
            __Unused15: string;
            __Unused16: string;
            __Unused17: string;
            __Unused18: string;
            __Unused19: string;
            __Unused20: string;
            CollatorSelection: string;
            Session: string;
            __Unused23: string;
            __Unused24: string;
            __Unused25: string;
            __Unused26: string;
            __Unused27: string;
            __Unused28: string;
            __Unused29: string;
            Multisig: string;
            __Unused31: string;
            __Unused32: string;
            __Unused33: string;
            __Unused34: string;
            __Unused35: string;
            __Unused36: string;
            __Unused37: string;
            __Unused38: string;
            __Unused39: string;
            TimeRelease: string;
            __Unused41: string;
            __Unused42: string;
            Proxy: string;
            __Unused44: string;
            __Unused45: string;
            __Unused46: string;
            __Unused47: string;
            __Unused48: string;
            __Unused49: string;
            __Unused50: string;
            __Unused51: string;
            __Unused52: string;
            __Unused53: string;
            __Unused54: string;
            __Unused55: string;
            __Unused56: string;
            __Unused57: string;
            __Unused58: string;
            __Unused59: string;
            Msa: string;
            Messages: string;
            Schemas: string;
            StatefulStorage: string;
            Capacity: string;
            FrequencyTxPayment: string;
            Handles: string;
            Passkey: string;
        };
    };
};
export default _default;
