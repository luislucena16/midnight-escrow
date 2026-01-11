import type {
  DAppConnectorAPI,
  DAppConnectorWalletAPI,
  ServiceUriConfig,
} from '@midnight-ntwrk/dapp-connector-api';
import { concatMap, filter, firstValueFrom, interval, map, of, take, tap, throwError, timeout, type Observable } from 'rxjs';
import semver from 'semver';
import {
  getConnectNetwork,
  getConfiguration,
  hasConnect,
  hasIsEnabled,
} from './lib/wallet-helpers';

export type ConnectToWalletResult = { wallet: DAppConnectorWalletAPI; uris: ServiceUriConfig };

export const connectToWallet = (): Promise<ConnectToWalletResult> => {
  const COMPATIBLE_CONNECTOR_API_VERSION = '4.x';
  const connectNetwork = getConnectNetwork();

  const obs = (interval(100).pipe(
    map((): DAppConnectorAPI | undefined => window.midnight?.mnLace),
      tap((api) => console.log(`check_wallet_api: hasApi=${Boolean(api)}`)),
      filter((api): api is DAppConnectorAPI => !!api),
      concatMap((api) =>
        semver.satisfies(api.apiVersion, COMPATIBLE_CONNECTOR_API_VERSION)
          ? of(api)
          : throwError(() => new Error(`Incompatible Midnight Lace API ${api.apiVersion}`)),
      ),
      take(1),
      timeout({ first: 1_000, with: () => throwError(() => new Error('Could not find Midnight Lace wallet')) }),
      concatMap(async (api) => {
        if (hasIsEnabled(api)) {
          return { api, enabled: await api.isEnabled() };
        }
        return { api, enabled: undefined };
      }),
      timeout({ first: 5_000, with: () => throwError(() => new Error('Wallet connector API timeout')) }),
      concatMap(async ({ api }) => {
        if (hasConnect(api)) {
          const connected = await api.connect(connectNetwork);
          const uris = await getConfiguration(connected);
          const result: ConnectToWalletResult = { wallet: connected as DAppConnectorWalletAPI, uris };
          return result;
        }

        const wallet = await api.enable();
        const uris = await api.serviceUriConfig();
        const result: ConnectToWalletResult = { wallet, uris };
        return result;
      }),
      tap(() => console.log('lace_connected')),
  ) as unknown) as Observable<ConnectToWalletResult>;
  return firstValueFrom(obs);
};
