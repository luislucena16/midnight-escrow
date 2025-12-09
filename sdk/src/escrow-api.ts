import { combineLatest, concat, from, map, Observable, tap, firstValueFrom, take } from "rxjs";
import { ContractAddress } from "@midnight-ntwrk/compact-runtime";
import {
  deployContract,
  FinalizedCallTxData,
  findDeployedContract,
  createCircuitCallTxInterface,
} from "@midnight-ntwrk/midnight-js-contracts";
import { type Logger } from "pino";
import { encodeTokenType, nativeToken } from "@midnight-ntwrk/ledger";
// Import escrow contract
import { EscrowContract as EscrowContractClass, escrowLedger, EscrowWitnesses } from "@midnight-escrow/contract";
import * as utils from "./utils.js";
import {
  EscrowContract,
  EscrowContractProviders,
  EscrowPrivateStateId,
  EscrowPrivateState,
  DeployedEscrowOnchainContract,
  DerivedEscrowContractState,
  DerivedEscrow,
} from "./common-types.js";

// Escrow contract instance - no witnesses needed
// Need to specify the generic type parameters explicitly to match EscrowContract type
const EscrowContractInstance = new EscrowContractClass<EscrowPrivateState, EscrowWitnesses<EscrowPrivateState>>({}) as EscrowContract;

export interface DeployedEscrowAPI {
  readonly deployedContractAddress: ContractAddress;
  readonly state: Observable<DerivedEscrowContractState>;
  create: (
    contributor: string, // ZswapCoinPublicKey as hex string
    admin: string, // admin coin public key hex
    amount: number,
    sender?: string // optional sender wallet address, falls back to contributor
  ) => Promise<FinalizedCallTxData<any, "create">>;
  release: (
    id: number,
    caller: string
  ) => Promise<FinalizedCallTxData<any, "release">>;
  refund: (
    id: number,
    caller: string
  ) => Promise<FinalizedCallTxData<any, "refund">>;
  vote: (
    id: number,
    voter: string,
    choice: "release" | "refund"
  ) => Promise<FinalizedCallTxData<any, "vote">>;
  dispute: (
    id: number,
    admin: string
  ) => Promise<FinalizedCallTxData<any, "dispute">>;
  getContractState: () => Promise<any>;
  getLedgerState: () => Promise<any>;
}

// Basic console-backed logger so progress is visible even without a pino instance
const consoleLogger = {
  trace: console.debug.bind(console),
  debug: console.debug.bind(console),
  info: console.info.bind(console),
  warn: console.warn.bind(console),
  error: console.error.bind(console),
  fatal: console.error.bind(console),
  child: () => consoleLogger,
} as unknown as Logger;

export class EscrowAPI implements DeployedEscrowAPI {
  deployedContractAddress: string;
  state: Observable<DerivedEscrowContractState>;
  private logger: Logger;

  private constructor(
    private providers: EscrowContractProviders,
    public readonly allReadyDeployedContract: DeployedEscrowOnchainContract,
    logger?: Logger
  ) {
    this.logger = logger ?? consoleLogger;
    this.deployedContractAddress =
      allReadyDeployedContract.deployTxData.public.contractAddress;

    // Set up state observable
    this.state = combineLatest(
      [
        providers.publicDataProvider
          .contractStateObservable(this.deployedContractAddress, {
            type: "all",
          })
          .pipe(
            map((contractState) => {
              // Parse ledger state using the escrow ledger parser
              try {
                const ledgerState = escrowLedger(contractState.data);
                
                // Convert escrows map to array
                const escrowsArray: DerivedEscrow[] = Array.from(ledgerState.escrows).map(
                  ([id, escrow]) => {
                    // Map state number to string
                    let stateStr: "active" | "released" | "refunded" = "active";
                    if (escrow.state === 0) stateStr = "active";
                    else if (escrow.state === 1) stateStr = "released";
                    else if (escrow.state === 2) stateStr = "refunded";

                    const voteToStr = (v: number): "none" | "release" | "refund" => {
                      if (v === 1) return "release";
                      if (v === 2) return "refund";
                      return "none";
                    };
                    
                    return {
                      id,
                      contributor: escrow.contributor.bytes,
                      sender: escrow.sender.bytes,
                      admin: escrow.admin.bytes,
                      voter1: escrow.voter1.bytes,
                      voter2: escrow.voter2.bytes,
                      voter3: escrow.voter3.bytes,
                      voter1Set: escrow.voter1_set === 1n,
                      voter2Set: escrow.voter2_set === 1n,
                      voter3Set: escrow.voter3_set === 1n,
                      vote1: voteToStr(escrow.vote1),
                      vote2: voteToStr(escrow.vote2),
                      vote3: voteToStr(escrow.vote3),
                      releaseVotes: escrow.release_votes,
                      refundVotes: escrow.refund_votes,
                      state: stateStr,
                      amount: escrow.amount,
                    };
                  }
                );
                
                return {
                  lastEscrowId: ledgerState.last_escrow_id,
                  escrows: escrowsArray,
                  treasury: ledgerState.treasury,
                };
              } catch (error) {
                this.logger?.warn("Failed to parse ledger state", { error });
                return {
                  lastEscrowId: 0n,
                  escrows: [] as DerivedEscrow[],
                  treasury: {
                    nonce: new Uint8Array(32),
                    color: new Uint8Array(32),
                    value: 0n,
                    mt_index: 0n,
                  },
                };
              }
            }),
            tap((ledgerState) =>
              this.logger.trace({
                ledgerStateChanged: {
                  ledgerState,
                },
              })
            )
          ),
        concat(from(providers.privateStateProvider.get(EscrowPrivateStateId))),
      ],
      (ledgerState, privateState) => {
        return {
          lastEscrowId: ledgerState.lastEscrowId,
          escrows: ledgerState.escrows,
          treasury: ledgerState.treasury,
        };
      }
    );
  }

  static async deployEscrowContract(
    providers: EscrowContractProviders,
    logger?: Logger
  ): Promise<EscrowAPI> {
    const log = logger ?? consoleLogger;
    log.info("Deploying escrow contract...");

    try {
      const deployedContract = await deployContract<EscrowContract>(
        providers,
        {
          contract: EscrowContractInstance,
          initialPrivateState: await EscrowAPI.getPrivateState(providers),
          privateStateId: EscrowPrivateStateId,
        }
      );

      log.trace("Escrow deployment successful", {
        contractDeployed: {
          finalizedDeployTxData: deployedContract.deployTxData.public,
        },
      });

      return new EscrowAPI(providers, deployedContract, logger);
    } catch (error) {
      log.error("Error in deployEscrowContract", {
        error,
        errorType: typeof error,
        errorMessage: error instanceof Error ? error.message : String(error),
        errorStack: error instanceof Error ? error.stack : undefined,
      });
      throw error;
    }
  }

  static async joinEscrowContract(
    providers: EscrowContractProviders,
    contractAddress: string,
    logger?: Logger
  ): Promise<EscrowAPI> {
    const log = logger ?? consoleLogger;
    log.info({
      joinContract: {
        contractAddress,
      },
    });

    // Fast path: use contract state (no deploy lookup)
    const maybeState = await providers.publicDataProvider.queryContractState(
      contractAddress
    );

    const state =
      maybeState ??
      (await firstValueFrom(
        providers.publicDataProvider
          .contractStateObservable(contractAddress, { type: "latest" })
          .pipe(take(1))
      ).catch(() => undefined));

    if (!state) {
      const message = `No contract state found at address ${contractAddress}`;
      log.error(message);
      throw new Error(message);
    }

    const callTx = createCircuitCallTxInterface(
      providers,
      EscrowContractInstance,
      contractAddress,
      EscrowPrivateStateId
    );

    const existingContract = {
      deployTxData: { public: { contractAddress } },
      callTx,
    } as DeployedEscrowOnchainContract;

    log.trace("Joined existing escrow contract via state lookup", {
      contractAddress,
    });

    return new EscrowAPI(providers, existingContract, logger);
  }

  coin(amount: number): { nonce: Uint8Array, color: Uint8Array, value: bigint } {
    const nonceBytes = utils.randomNonceBytes(32);
    const colorBytes = encodeTokenType(nativeToken());
    return {
      color: colorBytes,
      nonce: nonceBytes,
      value: BigInt(amount),
    };
  }

  async create(
    contributor: string,
    admin: string,
    amount: number,
    sender?: string
  ): Promise<FinalizedCallTxData<EscrowContract, "create">> {
    this.logger.info(`Creating escrow for contributor ${contributor} with amount ${amount}...`);

    const contributorKey = this.toZswapCoinPublicKey(contributor);
    const senderKey = this.toZswapCoinPublicKey(sender ?? contributor);
    const adminKey = this.toZswapCoinPublicKey(admin);
    
    const txData = await this.allReadyDeployedContract.callTx.create(
      contributorKey,
      senderKey,
      adminKey,
      this.coin(amount)
    );

    this.logger.trace({
      transactionAdded: {
        circuit: "create",
        txHash: txData.public.txHash,
        blockDetails: {
          blockHash: txData.public.blockHash,
          blockHeight: txData.public.blockHeight,
        },
      },
    });
    return txData;
  }

  async release(
    id: number,
    caller: string
  ): Promise<FinalizedCallTxData<EscrowContract, "release">> {
    this.logger.info(`Releasing escrow with id ${id}...`);

    const callerKey = this.toZswapCoinPublicKey(caller);
    const txData = await this.allReadyDeployedContract.callTx.release(
      BigInt(id),
      callerKey
    );

    this.logger.trace({
      transactionAdded: {
        circuit: "release",
        txHash: txData.public.txHash,
        blockDetails: {
          blockHash: txData.public.blockHash,
          blockHeight: txData.public.blockHeight,
        },
      },
    });
    return txData;
  }

  async refund(
    id: number,
    caller: string
  ): Promise<FinalizedCallTxData<EscrowContract, "refund">> {
    this.logger.info(`Refunding escrow with id ${id}...`);

    const callerKey = this.toZswapCoinPublicKey(caller);
    const txData = await this.allReadyDeployedContract.callTx.refund(
      BigInt(id),
      callerKey
    );

    this.logger.trace({
      transactionAdded: {
        circuit: "refund",
        txHash: txData.public.txHash,
        blockDetails: {
          blockHash: txData.public.blockHash,
          blockHeight: txData.public.blockHeight,
        },
      },
    });
    return txData;
  }

  async vote(
    id: number,
    voter: string,
    choice: "release" | "refund"
  ): Promise<FinalizedCallTxData<EscrowContract, "vote">> {
    this.logger.info(`Voting ${choice} on escrow ${id}...`);

    const voterKey = this.toZswapCoinPublicKey(voter);
    const voteValue = choice === "release" ? 1 : 2;

    const txData = await this.allReadyDeployedContract.callTx.vote(
      BigInt(id),
      voterKey,
      voteValue
    );

    this.logger.trace({
      transactionAdded: {
        circuit: "vote",
        txHash: txData.public.txHash,
        blockDetails: {
          blockHash: txData.public.blockHash,
          blockHeight: txData.public.blockHeight,
        },
      },
    });
    return txData;
  }

  async dispute(
    id: number,
    admin: string
  ): Promise<FinalizedCallTxData<EscrowContract, "dispute">> {
    this.logger.info(`Disputing escrow ${id}...`);

    const adminKey = this.toZswapCoinPublicKey(admin);
    const txData = await this.allReadyDeployedContract.callTx.dispute(
      BigInt(id),
      adminKey
    );

    this.logger.trace({
      transactionAdded: {
        circuit: "dispute",
        txHash: txData.public.txHash,
        blockDetails: {
          blockHash: txData.public.blockHash,
          blockHeight: txData.public.blockHeight,
        },
      },
    });
    return txData;
  }

  async getContractState(): Promise<any> {
    try {
      this.logger.info("Getting escrow contract state...", { address: this.deployedContractAddress });
      
      const contractState = await this.providers.publicDataProvider.queryContractState(
        this.deployedContractAddress
      );
      
      if (contractState) {
        this.logger.info("Contract state retrieved successfully");
        return {
          address: this.deployedContractAddress,
          data: contractState.data,
          // blockHeight and blockHash may not be directly on contractState
          blockHeight: (contractState as any).blockHeight,
          blockHash: (contractState as any).blockHash,
        };
      } else {
        this.logger.warn("No contract state found");
        return {
          address: this.deployedContractAddress,
          data: null,
          message: "No contract state found at this address"
        };
      }
    } catch (error) {
      this.logger.error("Failed to get contract state", { error: error instanceof Error ? error.message : error });
      return {
        address: this.deployedContractAddress,
        error: error instanceof Error ? error.message : "Failed to get contract state"
      };
    }
  }

  async getLedgerState(): Promise<any> {
    try {
      this.logger.info("Getting escrow ledger state...", { address: this.deployedContractAddress });
      
      const contractState = await this.getContractState();
      
      if (contractState.data) {
        // Try to parse the ledger state
        try {
          const ledgerState = escrowLedger(contractState.data);
          
          // Convert escrows map to array
          const escrowsArray = Array.from(ledgerState.escrows).map(([id, escrow]) => {
            let stateStr: "active" | "released" | "refunded" = "active";
            if (escrow.state === 0) stateStr = "active";
            else if (escrow.state === 1) stateStr = "released";
            else if (escrow.state === 2) stateStr = "refunded";

            const voteToStr = (v: number): "none" | "release" | "refund" => {
              if (v === 1) return "release";
              if (v === 2) return "refund";
              return "none";
            };
            
            return {
              id: id.toString(),
              contributor: Array.from(escrow.contributor.bytes).map(b => b.toString(16).padStart(2, '0')).join(''),
              sender: Array.from(escrow.sender.bytes).map(b => b.toString(16).padStart(2, '0')).join(''),
              admin: Array.from(escrow.admin.bytes).map(b => b.toString(16).padStart(2, '0')).join(''),
              voter1: Array.from(escrow.voter1.bytes).map(b => b.toString(16).padStart(2, '0')).join(''),
              voter2: Array.from(escrow.voter2.bytes).map(b => b.toString(16).padStart(2, '0')).join(''),
              voter3: Array.from(escrow.voter3.bytes).map(b => b.toString(16).padStart(2, '0')).join(''),
              voter1Set: escrow.voter1_set === 1n,
              voter2Set: escrow.voter2_set === 1n,
              voter3Set: escrow.voter3_set === 1n,
              vote1: voteToStr(escrow.vote1),
              vote2: voteToStr(escrow.vote2),
              vote3: voteToStr(escrow.vote3),
              releaseVotes: escrow.release_votes.toString(),
              refundVotes: escrow.refund_votes.toString(),
              state: stateStr,
              amount: escrow.amount.toString(),
            };
          });
          
          this.logger.info("Ledger state parsed successfully");
          return {
            address: this.deployedContractAddress,
            ledgerState: {
              lastEscrowId: ledgerState.last_escrow_id.toString(),
              escrows: escrowsArray,
              treasury: {
                nonce: Array.from(ledgerState.treasury.nonce).map(b => b.toString(16).padStart(2, '0')).join(''),
                color: Array.from(ledgerState.treasury.color).map(b => b.toString(16).padStart(2, '0')).join(''),
                value: ledgerState.treasury.value.toString(),
                mt_index: ledgerState.treasury.mt_index.toString(),
              },
            },
            blockHeight: contractState.blockHeight,
            blockHash: contractState.blockHash,
          };
        } catch (parseError) {
          this.logger.warn("Failed to parse ledger state", { error: parseError });
          return {
            address: this.deployedContractAddress,
            rawData: contractState.data,
            parseError: parseError instanceof Error ? parseError.message : "Failed to parse ledger state"
          };
        }
      } else {
        return contractState;
      }
    } catch (error) {
      this.logger.error("Failed to get ledger state", { error: error instanceof Error ? error.message : error });
      return {
        address: this.deployedContractAddress,
        error: error instanceof Error ? error.message : "Failed to get ledger state"
      };
    }
  }

  private toZswapCoinPublicKey(hexKey: string): { bytes: Uint8Array } {
    const hex = hexKey.replace(/^0x/, "");
    const tempBytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < hex.length; i += 2) {
      tempBytes[i / 2] = parseInt(hex.substr(i, 2), 16);
    }

    const bytes = new Uint8Array(32);
    if (tempBytes.length >= 32) {
      bytes.set(tempBytes.slice(0, 32), 0);
    } else {
      bytes.set(tempBytes, 0);
    }

    this.logger.trace("Converted hex key to ZswapCoinPublicKey", {
      originalHex: hexKey,
      hexLength: hex.length,
      bytesLength: bytes.length,
      bytes: Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join(""),
    });

    return { bytes };
  }

  private static async getPrivateState(
    providers: EscrowContractProviders
  ): Promise<Record<string, never>> {
    const existingPrivateState = await providers.privateStateProvider.get(
      EscrowPrivateStateId
    );
    return existingPrivateState ?? {};
  }
}
