export declare const ARBITRUM_RETRYABLE_TX_ABI: readonly [{
    readonly inputs: readonly [];
    readonly name: "NoTicketWithID";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "NotCallable";
    readonly type: "error";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }];
    readonly name: "Canceled";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "newTimeout";
        readonly type: "uint256";
    }];
    readonly name: "LifetimeExtended";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "retryTxHash";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "uint64";
        readonly name: "sequenceNum";
        readonly type: "uint64";
    }, {
        readonly indexed: false;
        readonly internalType: "uint64";
        readonly name: "donatedGas";
        readonly type: "uint64";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "gasDonor";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "maxRefund";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "submissionFeeRefund";
        readonly type: "uint256";
    }];
    readonly name: "RedeemScheduled";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "userTxHash";
        readonly type: "bytes32";
    }];
    readonly name: "Redeemed";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }];
    readonly name: "TicketCreated";
    readonly type: "event";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }];
    readonly name: "cancel";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }];
    readonly name: "getBeneficiary";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "getCurrentRedeemer";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "getLifetime";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }];
    readonly name: "getTimeout";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }];
    readonly name: "keepalive";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "ticketId";
        readonly type: "bytes32";
    }];
    readonly name: "redeem";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "requestId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "l1BaseFee";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "deposit";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "callvalue";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "gasFeeCap";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint64";
        readonly name: "gasLimit";
        readonly type: "uint64";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxSubmissionFee";
        readonly type: "uint256";
    }, {
        readonly internalType: "address";
        readonly name: "feeRefundAddress";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "beneficiary";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "retryTo";
        readonly type: "address";
    }, {
        readonly internalType: "bytes";
        readonly name: "retryData";
        readonly type: "bytes";
    }];
    readonly name: "submitRetryable";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}];
