import { ASSET_REFERENCE, mayachainAssetId } from '@shapeshiftoss/caip';
import { supportsMayachain } from '@shapeshiftoss/hdwallet-core';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterError, ErrorHandler } from '../../error/ErrorHandler';
import { ChainAdapterDisplayName, CONTRACT_INTERACTION } from '../../types';
import { toAddressNList, verifyLedgerAppOpen } from '../../utils';
import { bnOrZero } from '../../utils/bignumber';
import { assertAddressNotSanctioned } from '../../utils/validateAddress';
import { CosmosSdkBaseAdapter, Denoms } from '../CosmosSdkBaseAdapter';
import { MayachainMessageType } from '../types';
// static automatic native fee as defined by: https://daemon.mayachain.shapeshift.com/lcd/mayachain/constants
export const NATIVE_FEE = '2000000000';
const SUPPORTED_CHAIN_IDS = [KnownChainIds.MayachainMainnet];
const DEFAULT_CHAIN_ID = KnownChainIds.MayachainMainnet;
export class ChainAdapter extends CosmosSdkBaseAdapter {
    static rootBip44Params = {
        purpose: 44,
        coinType: Number(ASSET_REFERENCE.Mayachain),
        accountNumber: 0,
    };
    constructor(args) {
        super({
            assetId: mayachainAssetId,
            chainId: DEFAULT_CHAIN_ID,
            rootBip44Params: ChainAdapter.rootBip44Params,
            denom: Denoms.cacao,
            parser: new unchained.mayachain.TransactionParser({
                assetId: mayachainAssetId,
                chainId: args.chainId ?? DEFAULT_CHAIN_ID,
                midgardUrl: args.midgardUrl,
            }),
            supportedChainIds: SUPPORTED_CHAIN_IDS,
            ...args,
        });
    }
    assertSupportsChain(wallet) {
        if (!supportsMayachain(wallet)) {
            throw new ChainAdapterError(`wallet does not support: ${this.getDisplayName()}`, {
                translation: 'chainAdapters.errors.unsupportedChain',
                options: { chain: this.getDisplayName() },
            });
        }
    }
    getDisplayName() {
        return ChainAdapterDisplayName.Mayachain;
    }
    getName() {
        const enumIndex = Object.values(ChainAdapterDisplayName).indexOf(ChainAdapterDisplayName.Mayachain);
        return Object.keys(ChainAdapterDisplayName)[enumIndex];
    }
    getType() {
        return KnownChainIds.MayachainMainnet;
    }
    getFeeAssetId() {
        return this.assetId;
    }
    async getAddress(input) {
        try {
            const { wallet, accountNumber, pubKey, showOnDevice = false } = input;
            if (pubKey)
                return pubKey;
            this.assertSupportsChain(wallet);
            await verifyLedgerAppOpen(this.chainId, wallet);
            const bip44Params = this.getBip44Params({ accountNumber });
            const address = await wallet.mayachainGetAddress({
                addressNList: toAddressNList(bip44Params),
                showDisplay: showOnDevice,
            });
            if (!address)
                throw new Error('error getting address from wallet');
            return address;
        }
        catch (err) {
            return ErrorHandler(err, {
                translation: 'chainAdapters.errors.getAddress',
            });
        }
    }
    async signTransaction(signTxInput) {
        try {
            const { txToSign, wallet } = signTxInput;
            this.assertSupportsChain(wallet);
            await verifyLedgerAppOpen(this.chainId, wallet);
            const signedTx = await wallet.mayachainSignTx(txToSign);
            if (!signedTx?.serialized)
                throw new Error('error signing tx');
            return signedTx.serialized;
        }
        catch (err) {
            return ErrorHandler(err, {
                translation: 'chainAdapters.errors.signTransaction',
            });
        }
    }
    async buildSendApiTransaction(input) {
        try {
            const { sendMax, to, value, from } = input;
            const account = await this.getAccount(from);
            const amount = this.getAmount({ account, value, fee: NATIVE_FEE, sendMax });
            const msg = {
                type: MayachainMessageType.MsgSend,
                value: {
                    amount: [{ amount, denom: this.denom }],
                    from_address: from,
                    to_address: to,
                },
            };
            const tx = Object.assign(input, {
                account,
                msg,
                chainSpecific: { ...input.chainSpecific, fee: '0' },
            });
            return this.buildTransaction(tx);
        }
        catch (err) {
            return ErrorHandler(err, {
                translation: 'chainAdapters.errors.buildTransaction',
            });
        }
    }
    async buildSendTransaction(input) {
        try {
            const { accountNumber, wallet } = input;
            const from = await this.getAddress({ accountNumber, wallet });
            const tx = await this.buildSendApiTransaction({ ...input, from });
            return tx;
        }
        catch (err) {
            return ErrorHandler(err, {
                translation: 'chainAdapters.errors.buildTransaction',
            });
        }
    }
    async buildDepositTransaction(input) {
        try {
            const { from, value, memo } = input;
            const account = await this.getAccount(from);
            const msg = {
                type: MayachainMessageType.MsgDeposit,
                value: {
                    coins: [{ asset: 'MAYA.CACAO', amount: bnOrZero(value).toString() }],
                    memo,
                    signer: from,
                },
            };
            const tx = Object.assign(input, {
                account,
                msg,
                chainSpecific: { ...input.chainSpecific, fee: '0' },
            });
            return this.buildTransaction(tx);
        }
        catch (err) {
            return ErrorHandler(err, {
                translation: 'chainAdapters.errors.buildTransaction',
            });
        }
    }
    // eslint-disable-next-line require-await
    async getFeeData(_) {
        return {
            fast: { txFee: NATIVE_FEE, chainSpecific: { gasLimit: '500000' } },
            average: { txFee: NATIVE_FEE, chainSpecific: { gasLimit: '500000' } },
            slow: { txFee: NATIVE_FEE, chainSpecific: { gasLimit: '500000' } },
        };
    }
    async signAndBroadcastTransaction({ senderAddress, receiverAddress, signTxInput, }) {
        try {
            const { wallet } = signTxInput;
            await Promise.all([
                assertAddressNotSanctioned(senderAddress),
                receiverAddress !== CONTRACT_INTERACTION && assertAddressNotSanctioned(receiverAddress),
            ]);
            this.assertSupportsChain(wallet);
            const hex = await this.signTransaction(signTxInput);
            const txHash = await this.broadcastTransaction({ senderAddress, receiverAddress, hex });
            return txHash;
        }
        catch (err) {
            return ErrorHandler(err, {
                translation: 'chainAdapters.errors.signAndBroadcastTransaction',
            });
        }
    }
}
