import type {
  DAppConnectorAPI,
  DAppConnectorWalletAPI,
  ServiceUriConfig,
} from "@midnight-ntwrk/dapp-connector-api";
import { MidnightBech32m, ShieldedAddress } from "@midnight-ntwrk/wallet-sdk-address-format";

export type WalletNetwork = "mainnet" | "preprod" | "preview" | "undeployed";
const WALLET_NETWORKS: WalletNetwork[] = [
  "mainnet",
  "preprod",
  "preview",
  "undeployed",
];

const isFunction = (value: unknown): value is (...args: unknown[]) => unknown =>
  value instanceof Function;

const isString = (value: unknown): value is string =>
  Object.prototype.toString.call(value) === "[object String]";

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  Object.prototype.toString.call(value) === "[object Object]";

export const getConnectNetwork = (): WalletNetwork => {
  const envValue = import.meta.env.VITE_WALLET_NETWORK;
  const candidate = isString(envValue) ? envValue.toLowerCase() : "preview";
  return WALLET_NETWORKS.includes(candidate as WalletNetwork)
    ? (candidate as WalletNetwork)
    : "preview";
};

export const hasIsEnabled = (
  api: DAppConnectorAPI
): api is DAppConnectorAPI & { isEnabled: () => Promise<boolean> } =>
  isFunction(api.isEnabled);

export const hasConnect = (
  api: DAppConnectorAPI
): api is DAppConnectorAPI & { connect: (networkId: string) => Promise<unknown> } =>
  isFunction((api as { connect?: unknown }).connect);

export const getConfiguration = async (
  connected: unknown
): Promise<ServiceUriConfig> => {
  const candidate = connected as {
    getConfiguration?: () => Promise<ServiceUriConfig>;
    serviceUriConfig?: () => Promise<ServiceUriConfig>;
  };

  if (isFunction(candidate.getConfiguration)) {
    return candidate.getConfiguration();
  }

  if (isFunction(candidate.serviceUriConfig)) {
    return candidate.serviceUriConfig();
  }

  throw new Error("Wallet connector API does not provide configuration method");
};

export type WalletKeys = {
  address: string;
  coinPublicKey: string;
  encryptionPublicKey: string;
};

const decodeShieldedAddress = (shieldedAddress: string) => {
  if (shieldedAddress.startsWith("mn")) {
    const bech = MidnightBech32m.parse(shieldedAddress);
    const decoded = ShieldedAddress.codec.decode(bech.network, bech);
    return {
      coinPublicKey: decoded.coinPublicKeyString(),
      encryptionPublicKey: decoded.encryptionPublicKeyString(),
    };
  }

  if (/^[0-9a-fA-F]+$/.test(shieldedAddress) && shieldedAddress.length === 128) {
    return {
      coinPublicKey: shieldedAddress.slice(0, 64).toLowerCase(),
      encryptionPublicKey: shieldedAddress.slice(64).toLowerCase(),
    };
  }

  if (/^[A-Za-z0-9+/=]+$/.test(shieldedAddress)) {
    try {
      const bytes = Uint8Array.from(
        atob(shieldedAddress),
        (char) => char.charCodeAt(0)
      );
      if (bytes.length === 64) {
        const toHex = (chunk: Uint8Array) =>
          Array.from(chunk)
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("");
        return {
          coinPublicKey: toHex(bytes.slice(0, 32)),
          encryptionPublicKey: toHex(bytes.slice(32)),
        };
      }
    } catch {
      // Ignore base64 decode errors and fall through.
    }
  }

  throw new Error("Unsupported shielded address format");
};

const extractShieldedAddress = (value: unknown): string | null => {
  if (isString(value)) return value;
  if (Array.isArray(value)) {
    const first = value.find((item) => isString(item));
    return isString(first) ? first : null;
  }
  if (isPlainObject(value)) {
    const coinKey = value.shieldedCoinPublicKey;
    const encKey = value.shieldedEncryptionPublicKey;
    if (isString(coinKey) && isString(encKey)) {
      return `${coinKey}${encKey}`;
    }
    const candidates = ["shieldedAddress", "address", "shielded"];
    for (const key of candidates) {
      const candidate = value[key];
      if (isString(candidate)) return candidate;
    }
  }
  return null;
};

export const getWalletKeys = async (
  wallet: DAppConnectorWalletAPI
): Promise<WalletKeys> => {
  const maybeState = (wallet as { state?: () => Promise<WalletKeys> }).state;
  if (isFunction(maybeState)) {
    const state = await maybeState();
    return {
      address: isString(state.address) ? state.address : "",
      coinPublicKey: isString(state.coinPublicKey) ? state.coinPublicKey : "",
      encryptionPublicKey: isString(state.encryptionPublicKey)
        ? state.encryptionPublicKey
        : "",
    };
  }

  const addressesProvider = wallet as {
    getShieldedAddresses?: () => Promise<unknown>;
    getShieldedAddress?: () => Promise<unknown>;
  };

  const addresses = isFunction(addressesProvider.getShieldedAddresses)
    ? await addressesProvider.getShieldedAddresses()
    : isFunction(addressesProvider.getShieldedAddress)
      ? await addressesProvider.getShieldedAddress()
      : null;

  if (isPlainObject(addresses)) {
    const coinKey = addresses.shieldedCoinPublicKey;
    const encKey = addresses.shieldedEncryptionPublicKey;
    if (isString(coinKey) && isString(encKey)) {
      return {
        coinPublicKey: coinKey,
        encryptionPublicKey: encKey,
        address: isString(addresses.shieldedAddress)
          ? addresses.shieldedAddress
          : `${coinKey}${encKey}`,
      };
    }
  }

  const shieldedAddress = extractShieldedAddress(addresses);
  if (!shieldedAddress) {
    throw new Error("Wallet did not return a shielded address");
  }
  const decoded = decodeShieldedAddress(shieldedAddress);
  return { ...decoded, address: shieldedAddress };
};

export { isFunction };
