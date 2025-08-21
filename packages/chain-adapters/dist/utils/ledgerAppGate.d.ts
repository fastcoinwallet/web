/// <reference types="node" />
import type { ChainId } from '@shapeshiftoss/caip';
import type { HDWallet } from '@shapeshiftoss/hdwallet-core';
import { KnownChainIds } from '@shapeshiftoss/types';
import { EventEmitter } from 'node:events';
export declare const emitter: EventEmitter;
export type LedgerOpenAppEventArgs = {
    chainId: ChainId;
    reject: (reason?: any) => void;
};
export declare const getLedgerAppName: (chainId: ChainId | KnownChainIds | undefined) => "THORChain" | "Ethereum" | "Cosmos" | "Bitcoin" | "Bitcoin Cash" | "Dogecoin" | "Litecoin";
export declare const verifyLedgerAppOpen: (chainId: ChainId | KnownChainIds, wallet: HDWallet) => Promise<void>;
