import {
  concatMap,
  filter,
  firstValueFrom,
  interval,
  map,
  of,
  take,
  tap,
  throwError,
  timeout,
  catchError,
} from "rxjs";
import { pipe as fnPipe } from "fp-ts/function";
import {
  type DAppConnectorAPI,
  type DAppConnectorWalletAPI,
  type ServiceUriConfig,
} from "@midnight-ntwrk/dapp-connector-api";
import semver from "semver";
import { FetchZkConfigProvider } from "@midnight-ntwrk/midnight-js-fetch-zk-config-provider";
import { levelPrivateStateProvider } from "@midnight-ntwrk/midnight-js-level-private-state-provider";
import { httpClientProofProvider } from "@midnight-ntwrk/midnight-js-http-client-proof-provider";
import { indexerPublicDataProvider } from "@midnight-ntwrk/midnight-js-indexer-public-data-provider";
import { EscrowCircuitKeys, EscrowContractProviders } from "@midnight-escrow/sdk";
import { BalancedTransaction, createBalancedTx, UnbalancedTransaction } from "@midnight-ntwrk/midnight-js-types";
import { CoinInfo } from "@midnight-ntwrk/compact-runtime";
import { getLedgerNetworkId, getZswapNetworkId, setNetworkId, NetworkId } from "@midnight-ntwrk/midnight-js-network-id";
import { Transaction, type TransactionId } from "@midnight-ntwrk/ledger";
import { Transaction as ZswapTransaction } from "@midnight-ntwrk/zswap";
import { logger } from "./logger";


export interface WalletAndProvider{
    readonly wallet: DAppConnectorWalletAPI,
    readonly uris: ServiceUriConfig,
    readonly providers: EscrowContractProviders
}

export const connectWallet = async (): Promise<{
  wallet: DAppConnectorWalletAPI;
  uris: ServiceUriConfig;
}> => {
  const COMPATIBLE_CONNECTOR_API_VERSION = "1.x";
  return firstValueFrom(
    fnPipe(
      interval(100),
      map(() => window.midnight?.mnLace),
      tap((connectorAPI) => {
        console.info(connectorAPI, "Check for wallet connector API");
      }),
      filter(
        (connectorAPI): connectorAPI is DAppConnectorAPI => !!connectorAPI
      ),
      concatMap((connectorAPI) =>
        semver.satisfies(
          connectorAPI.apiVersion,
          COMPATIBLE_CONNECTOR_API_VERSION
        )
          ? of(connectorAPI)
          : throwError(() => {
              console.error(
                {
                  expected: COMPATIBLE_CONNECTOR_API_VERSION,
                  actual: connectorAPI.apiVersion,
                },
                "Incompatible version of wallet connector API"
              );

              return new Error(
                `Incompatible version of Midnight Lace wallet found. Require '${COMPATIBLE_CONNECTOR_API_VERSION}', got '${connectorAPI.apiVersion}'.`
              );
            })
      ),
      tap((connectorAPI) => {
        console.info(
          connectorAPI,
          "Compatible wallet connector API found. Connecting."
        );
      }),
      take(1),
      timeout({
        first: 1_000,
        with: () =>
          throwError(() => {
            console.error("Could not find wallet connector API");

            return new Error(
              "Could not find Midnight Lace wallet. Extension installed?"
            );
          }),
      }),
      concatMap(async (connectorAPI) => {
        const isEnabled = await connectorAPI.isEnabled();

        console.info(isEnabled, "Wallet connector API enabled status");

        return connectorAPI;
      }),
      timeout({
        first: 5_000,
        with: () =>
          throwError(() => {
            console.error("Wallet connector API has failed to respond");

            return new Error(
              "Midnight Lace wallet has failed to respond. Extension enabled?"
            );
          }),
      }),
      concatMap(async (connectorAPI) => ({
        walletConnectorAPI: await connectorAPI.enable(),
        connectorAPI,
      })),
      catchError((error, apis) =>
        error
          ? throwError(() => {
              console.error("Unable to enable connector API");
              return new Error("Application is not authorized");
            })
          : apis
      ),
      concatMap(async ({ walletConnectorAPI, connectorAPI }) => {
        const uris = await connectorAPI.serviceUriConfig();

        console.info(
          "Connected to wallet connector API and retrieved service configuration"
        );

        return { wallet: walletConnectorAPI, uris };
      })
    )
  );
};

export const initialWalletAndProviders =
  async (): Promise<WalletAndProvider> => {
    // Ensure indexer prepends TestNet network byte (02) instead of default 00
    setNetworkId(NetworkId.TestNet);

    const { wallet, uris } = await connectWallet();
    const walletState = await wallet.state();

    // Normalize contract addresses to 34-byte (68 hex) unprefixed form; indexer client will prepend network id.
    const normalizeContractAddress = (contractAddress: string) => {
      let hex = contractAddress.replace(/^0x/, "");
      if (hex.length % 2 === 1) hex = `0${hex}`;
      // If already prefixed (70 hex), drop the first byte (network id)
      if (hex.length === 70) {
        hex = hex.slice(2);
      }
      return hex;
    };

    const rawPublicDataProvider = indexerPublicDataProvider(
      uris.indexerUri,
      uris.indexerWsUri
    );

    const providers = {
      privateStateProvider: levelPrivateStateProvider({
        privateStateStoreName: "bboard-private-state",
      }),
      zkConfigProvider: new FetchZkConfigProvider<EscrowCircuitKeys>(
        window.location.origin,
        fetch.bind(window)
      ),
      proofProvider: httpClientProofProvider(uris.proverServerUri),
      publicDataProvider: {
        ...rawPublicDataProvider,
        contractStateObservable(contractAddress: string, config: any) {
          const addr = normalizeContractAddress(contractAddress);
          return rawPublicDataProvider.contractStateObservable(addr, config);
        },
        queryContractState(contractAddress: string) {
          const addr = normalizeContractAddress(contractAddress);
          return rawPublicDataProvider.queryContractState(addr);
        },
      },
      walletProvider: {
        coinPublicKey: walletState.coinPublicKey,
        encryptionPublicKey: walletState.encryptionPublicKey,
        balanceTx(
          tx: UnbalancedTransaction,
          newCoins: CoinInfo[]
        ): Promise<BalancedTransaction> {
          return wallet
            .balanceAndProveTransaction(
              ZswapTransaction.deserialize(
                tx.serialize(getLedgerNetworkId()),
                getZswapNetworkId()
              ),
              newCoins
            )
            .then((zswapTx) =>
              Transaction.deserialize(
                zswapTx.serialize(getZswapNetworkId()),
                getLedgerNetworkId()
              )
            )
            .then(createBalancedTx)
            .finally(() => {
              console.log("balanceTxDone");
            });
        },
      },
      midnightProvider: {
        submitTx(tx: BalancedTransaction): Promise<TransactionId> {
          return wallet.submitTransaction(tx);
        },
      },
    };

    return { wallet, uris, providers };
  };
