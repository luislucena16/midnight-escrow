import { useState } from "react";
import { EscrowAPI, type DeployedEscrowAPI } from "@midnight-escrow/sdk";
import { initialWalletAndProviders, type WalletAndProvider } from "./provider";
import { logger } from "./logger";
import { MidnightBech32m, ShieldedAddress } from "@midnight-ntwrk/wallet-sdk-address-format";

// Get contract address from environment variable
const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

if (!CONTRACT_ADDRESS) {
  throw new Error('VITE_CONTRACT_ADDRESS is not set in .env file');
}

const bytesToHex = (bytes: Uint8Array) =>
  Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

const normalizeContributor = (value: string): string => {
  const trimmed = value.trim();

  if (!trimmed) {
    throw new Error("Contributor address is required");
  }

  if (trimmed.startsWith("mn")) {
    try {
      const bech = MidnightBech32m.parse(trimmed);
      const shielded = ShieldedAddress.codec.decode(bech.network, bech);
      return bytesToHex(Uint8Array.from(shielded.coinPublicKey.data));
    } catch (error) {
      throw new Error("Invalid shielded address; double-check the mn_shield-addr value.");
    }
  }

  if (/^[A-Za-z0-9+/=]+$/.test(trimmed)) {
    try {
      const bytes = Uint8Array.from(atob(trimmed), (char) => char.charCodeAt(0));
      if (bytes.length === 32) {
        return bytesToHex(bytes);
      }
    } catch {
      // Not base64, fall through to hex validation
    }
  }

  const hex = trimmed.replace(/^0x/, "");
  if (!/^[0-9a-fA-F]+$/.test(hex) || hex.length !== 64) {
    throw new Error("Contributor must be a shielded address or 64-character coin public key (hex)");
  }

  return hex.toLowerCase();
};

export default function EscrowDApp() {
  const [connected, setConnected] = useState(false);
  const [wallet, setWallet] = useState<WalletAndProvider>();
  const [escrowApi, setEscrowApi] = useState<DeployedEscrowAPI>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [coinPublicKey, setCoinPublicKey] = useState<string>('');
  const [adminAddress, setAdminAddress] = useState<string>('');

  // Form inputs
  const [dustAmount, setDustAmount] = useState('');
  const [contributorAddress, setContributorAddress] = useState('');
  const [releaseEscrowId, setReleaseEscrowId] = useState('');
  const [refundEscrowId, setRefundEscrowId] = useState('');
  const [voteEscrowId, setVoteEscrowId] = useState('');
  const [voteChoice, setVoteChoice] = useState<'release' | 'refund'>('release');
  const [voteAddress, setVoteAddress] = useState<string>('');
  const [disputeEscrowId, setDisputeEscrowId] = useState('');
  const connectWallet = async () => {
    setLoading(true);
    setError('');

    try {
      logger.info("[dapp] Connecting wallet and providers...");
      const wallet = await initialWalletAndProviders();
      logger.info("[dapp] Providers ready, joining contract", { contractAddress: CONTRACT_ADDRESS });
      const api = await EscrowAPI.joinEscrowContract(wallet.providers, CONTRACT_ADDRESS, logger);
      logger.info("[dapp] Joined contract", { contractAddress: CONTRACT_ADDRESS });
      const state = await wallet.wallet.state();
      setWalletAddress(state.address ?? '');
      setCoinPublicKey(state.coinPublicKey ?? '');
      setAdminAddress(state.coinPublicKey ?? '');
      setVoteAddress(state.coinPublicKey ?? '');
      setWallet(wallet);
      setEscrowApi(api);
      setConnected(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(message);
      logger.error('[dapp] Connect wallet error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEscrow = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError('');
    if (!escrowApi) {
      setError('Contract not joined');
      setLoading(false);
      return;
    }

    try {
      if (!contributorAddress.trim() || !dustAmount.trim()) {
        throw("Contributor address and amount are required");
      }
      const amountNum = parseFloat(dustAmount);
      if (isNaN(amountNum) || amountNum <= 0) {
        throw("Invalid amount");
      }
      const normalizedContributor = normalizeContributor(contributorAddress);
      const normalizedAdmin = normalizeContributor(adminAddress || coinPublicKey);
      const senderAddress = coinPublicKey
        ? normalizeContributor(coinPublicKey)
        : normalizedContributor;

      const createResult = await escrowApi.create(
        normalizedContributor,
        normalizedAdmin,
        amountNum,
        senderAddress
      );
      logger.info('Escrow created', { txHash: createResult.public.txHash });
      alert(`Escrow created successfully! TX hash: ${createResult.public.txHash}`);
      setContributorAddress('');
      setDustAmount('');

    } catch (err: any) {
      setError(err.message || 'An unknown error occurred');
      console.error('Create escrow error:', err);
      logger.error('[dapp] Create escrow failed', {
        error: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setLoading(false);
    }
  };
  const handleReleaseEscrow = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    if (!escrowApi) {
      setError('Contract not joined');
      setLoading(false);
      return;
    }
    try {
      const escrowId = BigInt(releaseEscrowId);
      const caller = coinPublicKey ? normalizeContributor(coinPublicKey) : '';
      if (!caller) {
        throw new Error('Missing caller key');
      }
      await escrowApi.release(Number(escrowId), caller);
      alert(`Escrow released successfully! Escrow ID: ${escrowId}`);
      setReleaseEscrowId('');
    } catch (err: any) {
      setError(err.message || 'Failed to release escrow');
      console.error('Release escrow error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefundEscrow = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    if (!escrowApi) {
      setError('Contract not joined');
      setLoading(false);
      return;
    }
    try {
      const escrowId = BigInt(refundEscrowId);
      const admin = normalizeContributor(adminAddress || coinPublicKey);
      await escrowApi.refund(Number(escrowId), admin);
      alert(`Escrow refunded successfully! Escrow ID: ${escrowId}`);
      setRefundEscrowId('');
    } catch (err: any) {
      setError(err.message || 'Failed to refund escrow');
      console.error('Refund escrow error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVoteEscrow = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    if (!escrowApi) {
      setError('Contract not joined');
      setLoading(false);
      return;
    }
    try {
      const escrowId = BigInt(voteEscrowId);
      const voter = normalizeContributor(voteAddress || coinPublicKey);
      await escrowApi.vote(Number(escrowId), voter, voteChoice);
      alert(`Vote submitted for escrow ${escrowId}`);
      setVoteEscrowId('');
    } catch (err: any) {
      setError(err.message || 'Failed to vote');
      console.error('Vote escrow error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDisputeEscrow = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    if (!escrowApi) {
      setError('Contract not joined');
      setLoading(false);
      return;
    }
    try {
      const escrowId = BigInt(disputeEscrowId);
      const admin = normalizeContributor(adminAddress || coinPublicKey);
      await escrowApi.dispute(Number(escrowId), admin);
      alert(`Dispute executed for escrow ${escrowId}`);
      setDisputeEscrowId('');
    } catch (err: any) {
      setError(err.message || 'Failed to dispute escrow');
      console.error('Dispute escrow error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Midnight Escrow DApp</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Using local SDK from <code>midnight-escrow</code> package
      </p>

      {error && (
        <div
          style={{
            backgroundColor: '#fee',
            color: '#c00',
            padding: '10px',
            borderRadius: '4px',
            marginBottom: '20px',
          }}
        >
          {error}
        </div>
      )}

      {!connected ? (
        <div>
          <p>Connect your Lace wallet to interact with the escrow contract.</p>
          <button
            onClick={connectWallet}
            disabled={loading}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            {loading ? 'Connecting...' : 'Connect Lace Wallet'}
          </button>
        </div>
      ) : (
        <div>
          <div
            style={{
              backgroundColor: '#e7f3ff',
              padding: '15px',
              borderRadius: '4px',
              marginBottom: '20px',
            }}
          >
            <div style={{ marginBottom: '10px' }}>
              <strong>Shielded Address:</strong>{' '}
              <span style={{ fontFamily: 'monospace', fontSize: '12px', wordBreak: 'break-all' }}>
                {walletAddress}
              </span>
              <button
                onClick={() => {
                  if (walletAddress) {
                    navigator.clipboard.writeText(walletAddress);
                    alert('Shielded address copied to clipboard!');
                  }
                }}
                style={{
                  marginLeft: '10px',
                  padding: '5px 10px',
                  fontSize: '12px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              >
                Copy
              </button>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <strong>Balance:</strong> {0} tDUST (smallest units)
            </div>
            <div style={{ marginBottom: '10px' }}>
              <strong>Coin Public Key (hex):</strong>{' '}
              <span style={{ fontFamily: 'monospace', fontSize: '12px', wordBreak: 'break-all' }}>
                {coinPublicKey}
              </span>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <strong>Contract:</strong>{' '}
              <span style={{ fontFamily: 'monospace', fontSize: '12px' }}>{CONTRACT_ADDRESS}</span>
            </div>
            <div>
              <strong>Last Escrow ID:</strong> {1}
            </div>
          </div>

          {/* Create Escrow Form */}
          <div
            style={{
              border: '1px solid #ddd',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '30px',
            }}
          >
            <h2>Create New Escrow</h2>
            <form onSubmit={handleCreateEscrow}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  DUST Amount (required) *
                </label>
                <input
                  type="number"
                  value={dustAmount}
                  onChange={(e) => setDustAmount(e.target.value)}
                  placeholder="e.g., 1000"
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    fontSize: '14px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
                <small>Enter amount in smallest units (1 DUST = 1,000,000,000 smallest units)</small>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Contributor (coin public key or shielded address) *
                </label>
                <input
                  type="text"
                  value={contributorAddress}
                  onChange={(e) => setContributorAddress(e.target.value)}
                  placeholder="Coin public key hex (64 chars) or mn1... shielded address"
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    fontSize: '14px',
                    fontFamily: 'monospace',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginTop: '6px' }}>
                  <small style={{ color: '#28a745', flex: 1 }}>
                    ✅ Paste the contributor&apos;s 64-char coin public key (hex) or their mn1... shielded address; we will convert it automatically.
                  </small>
                  <button
                    type="button"
                    onClick={() => coinPublicKey && setContributorAddress(coinPublicKey)}
                    disabled={!coinPublicKey}
                    style={{
                      padding: '6px 10px',
                      fontSize: '12px',
                      backgroundColor: coinPublicKey ? '#f0f0f0' : '#ddd',
                      color: '#333',
                      border: '1px solid #ccc',
                      borderRadius: '3px',
                      cursor: coinPublicKey ? 'pointer' : 'not-allowed',
                    }}
                  >
                    Use my coin public key
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Admin (coin public key or shielded address) *
                </label>
                <input
                  type="text"
                  value={adminAddress}
                  onChange={(e) => setAdminAddress(e.target.value)}
                  placeholder="Admin coin public key hex (64 chars) or mn1... shielded address"
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    fontSize: '14px',
                    fontFamily: 'monospace',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginTop: '6px' }}>
                  <small style={{ color: '#28a745', flex: 1 }}>
                    ✅ Admin will be able to refund or dispute. Use a different address than contributor and sender.
                  </small>
                  <button
                    type="button"
                    onClick={() => coinPublicKey && setAdminAddress(coinPublicKey)}
                    disabled={!coinPublicKey}
                    style={{
                      padding: '6px 10px',
                      fontSize: '12px',
                      backgroundColor: coinPublicKey ? '#f0f0f0' : '#ddd',
                      color: '#333',
                      border: '1px solid #ccc',
                      borderRadius: '3px',
                      cursor: coinPublicKey ? 'pointer' : 'not-allowed',
                    }}
                  >
                    Use my coin public key
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '10px 20px',
                  fontSize: '16px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                {loading ? 'Creating... (this may take 3-5 minutes for proof generation)' : 'Create Escrow'}
              </button>
            </form>
          </div>

          {/* Release Escrow Form */}
          <div
            style={{
              border: '1px solid #ddd',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '30px',
            }}
          >
            <h2>Release Escrow</h2>
            <form onSubmit={handleReleaseEscrow}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Escrow ID (required) *
                </label>
                <input
                  type="number"
                  value={releaseEscrowId}
                  onChange={(e) => setReleaseEscrowId(e.target.value)}
                  placeholder="e.g., 0"
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    fontSize: '14px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
                <small>Enter the escrow ID to release (0-based index)</small>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '10px 20px',
                  fontSize: '16px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                {loading ? 'Releasing... (this may take 3-5 minutes for proof generation)' : 'Release Escrow'}
              </button>
            </form>
          </div>

          {/* Refund Escrow Form */}
          <div
            style={{
              border: '1px solid #ddd',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '30px',
            }}
          >
            <h2>Refund Escrow</h2>
            <form onSubmit={handleRefundEscrow}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Escrow ID (required) *
                </label>
                <input
                  type="number"
                  value={refundEscrowId}
                  onChange={(e) => setRefundEscrowId(e.target.value)}
                  placeholder="e.g., 0"
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    fontSize: '14px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
                <small>Enter the escrow ID to refund (0-based index)</small>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '10px 20px',
                  fontSize: '16px',
                  backgroundColor: '#ff9800',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                {loading ? 'Refunding... (this may take 3-5 minutes for proof generation)' : 'Refund Escrow'}
              </button>
            </form>
          </div>

          {/* Vote Escrow Form */}
          <div
            style={{
              border: '1px solid #ddd',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '30px',
            }}
          >
            <h2>Vote (release/refund)</h2>
            <form onSubmit={handleVoteEscrow}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Escrow ID (required) *
                </label>
                <input
                  type="number"
                  value={voteEscrowId}
                  onChange={(e) => setVoteEscrowId(e.target.value)}
                  placeholder="e.g., 0"
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    fontSize: '14px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Voter (coin public key or shielded address) *
                </label>
                <input
                  type="text"
                  value={voteAddress}
                  onChange={(e) => setVoteAddress(e.target.value)}
                  placeholder="Voter coin public key hex (64 chars) or mn1... shielded address"
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    fontSize: '14px',
                    fontFamily: 'monospace',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Choice
                </label>
                <select
                  value={voteChoice}
                  onChange={(e) => setVoteChoice(e.target.value as 'release' | 'refund')}
                  style={{ padding: '8px', fontSize: '14px' }}
                >
                  <option value="release">Release</option>
                  <option value="refund">Refund</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '10px 20px',
                  fontSize: '16px',
                  backgroundColor: '#6c63ff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                {loading ? 'Voting...' : 'Submit Vote'}
              </button>
            </form>
          </div>

          {/* Dispute Escrow Form */}
          <div
            style={{
              border: '1px solid #ddd',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '30px',
            }}
          >
            <h2>Dispute (admin)</h2>
            <form onSubmit={handleDisputeEscrow}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Escrow ID (required) *
                </label>
                <input
                  type="number"
                  value={disputeEscrowId}
                  onChange={(e) => setDisputeEscrowId(e.target.value)}
                  placeholder="e.g., 0"
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    fontSize: '14px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '10px 20px',
                  fontSize: '16px',
                  backgroundColor: '#e91e63',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                {loading ? 'Disputing...' : 'Dispute (admin)'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
