'use strict';
const __compactRuntime = require('@midnight-ntwrk/compact-runtime');
const expectedRuntimeVersionString = '0.9.0';
const expectedRuntimeVersion = expectedRuntimeVersionString.split('-')[0].split('.').map(Number);
const actualRuntimeVersion = __compactRuntime.versionString.split('-')[0].split('.').map(Number);
if (expectedRuntimeVersion[0] != actualRuntimeVersion[0]
     || (actualRuntimeVersion[0] == 0 && expectedRuntimeVersion[1] != actualRuntimeVersion[1])
     || expectedRuntimeVersion[1] > actualRuntimeVersion[1]
     || (expectedRuntimeVersion[1] == actualRuntimeVersion[1] && expectedRuntimeVersion[2] > actualRuntimeVersion[2]))
   throw new __compactRuntime.CompactError(`Version mismatch: compiled code expects ${expectedRuntimeVersionString}, runtime is ${__compactRuntime.versionString}`);
{ const MAX_FIELD = 52435875175126190479447740508185965837690552500527637822603658699938581184512n;
  if (__compactRuntime.MAX_FIELD !== MAX_FIELD)
     throw new __compactRuntime.CompactError(`compiler thinks maximum field value is ${MAX_FIELD}; run time thinks it is ${__compactRuntime.MAX_FIELD}`)
}

const _descriptor_0 = new __compactRuntime.CompactTypeUnsignedInteger(4294967295n, 4);

const _descriptor_1 = new __compactRuntime.CompactTypeBytes(32);

class _ZswapCoinPublicKey_0 {
  alignment() {
    return _descriptor_1.alignment();
  }
  fromValue(value_0) {
    return {
      bytes: _descriptor_1.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_1.toValue(value_0.bytes);
  }
}

const _descriptor_2 = new _ZswapCoinPublicKey_0();

const _descriptor_3 = new __compactRuntime.CompactTypeUnsignedInteger(1n, 1);

const _descriptor_4 = new __compactRuntime.CompactTypeEnum(2, 1);

const _descriptor_5 = new __compactRuntime.CompactTypeUnsignedInteger(255n, 1);

const _descriptor_6 = new __compactRuntime.CompactTypeEnum(2, 1);

const _descriptor_7 = new __compactRuntime.CompactTypeUnsignedInteger(340282366920938463463374607431768211455n, 16);

class _Escrow_0 {
  alignment() {
    return _descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_3.alignment().concat(_descriptor_3.alignment().concat(_descriptor_3.alignment().concat(_descriptor_4.alignment().concat(_descriptor_4.alignment().concat(_descriptor_4.alignment().concat(_descriptor_5.alignment().concat(_descriptor_5.alignment().concat(_descriptor_6.alignment().concat(_descriptor_7.alignment())))))))))))))));
  }
  fromValue(value_0) {
    return {
      contributor: _descriptor_2.fromValue(value_0),
      sender: _descriptor_2.fromValue(value_0),
      admin: _descriptor_2.fromValue(value_0),
      voter1: _descriptor_2.fromValue(value_0),
      voter2: _descriptor_2.fromValue(value_0),
      voter3: _descriptor_2.fromValue(value_0),
      voter1_set: _descriptor_3.fromValue(value_0),
      voter2_set: _descriptor_3.fromValue(value_0),
      voter3_set: _descriptor_3.fromValue(value_0),
      vote1: _descriptor_4.fromValue(value_0),
      vote2: _descriptor_4.fromValue(value_0),
      vote3: _descriptor_4.fromValue(value_0),
      release_votes: _descriptor_5.fromValue(value_0),
      refund_votes: _descriptor_5.fromValue(value_0),
      state: _descriptor_6.fromValue(value_0),
      amount: _descriptor_7.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_2.toValue(value_0.contributor).concat(_descriptor_2.toValue(value_0.sender).concat(_descriptor_2.toValue(value_0.admin).concat(_descriptor_2.toValue(value_0.voter1).concat(_descriptor_2.toValue(value_0.voter2).concat(_descriptor_2.toValue(value_0.voter3).concat(_descriptor_3.toValue(value_0.voter1_set).concat(_descriptor_3.toValue(value_0.voter2_set).concat(_descriptor_3.toValue(value_0.voter3_set).concat(_descriptor_4.toValue(value_0.vote1).concat(_descriptor_4.toValue(value_0.vote2).concat(_descriptor_4.toValue(value_0.vote3).concat(_descriptor_5.toValue(value_0.release_votes).concat(_descriptor_5.toValue(value_0.refund_votes).concat(_descriptor_6.toValue(value_0.state).concat(_descriptor_7.toValue(value_0.amount))))))))))))))));
  }
}

const _descriptor_8 = new _Escrow_0();

const _descriptor_9 = new __compactRuntime.CompactTypeUnsignedInteger(18446744073709551615n, 8);

class _QualifiedCoinInfo_0 {
  alignment() {
    return _descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_7.alignment().concat(_descriptor_9.alignment())));
  }
  fromValue(value_0) {
    return {
      nonce: _descriptor_1.fromValue(value_0),
      color: _descriptor_1.fromValue(value_0),
      value: _descriptor_7.fromValue(value_0),
      mt_index: _descriptor_9.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_1.toValue(value_0.nonce).concat(_descriptor_1.toValue(value_0.color).concat(_descriptor_7.toValue(value_0.value).concat(_descriptor_9.toValue(value_0.mt_index))));
  }
}

const _descriptor_10 = new _QualifiedCoinInfo_0();

class _CoinInfo_0 {
  alignment() {
    return _descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_7.alignment()));
  }
  fromValue(value_0) {
    return {
      nonce: _descriptor_1.fromValue(value_0),
      color: _descriptor_1.fromValue(value_0),
      value: _descriptor_7.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_1.toValue(value_0.nonce).concat(_descriptor_1.toValue(value_0.color).concat(_descriptor_7.toValue(value_0.value)));
  }
}

const _descriptor_11 = new _CoinInfo_0();

const _descriptor_12 = new __compactRuntime.CompactTypeBoolean();

class _ContractAddress_0 {
  alignment() {
    return _descriptor_1.alignment();
  }
  fromValue(value_0) {
    return {
      bytes: _descriptor_1.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_1.toValue(value_0.bytes);
  }
}

const _descriptor_13 = new _ContractAddress_0();

class _Either_0 {
  alignment() {
    return _descriptor_12.alignment().concat(_descriptor_2.alignment().concat(_descriptor_13.alignment()));
  }
  fromValue(value_0) {
    return {
      is_left: _descriptor_12.fromValue(value_0),
      left: _descriptor_2.fromValue(value_0),
      right: _descriptor_13.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_12.toValue(value_0.is_left).concat(_descriptor_2.toValue(value_0.left).concat(_descriptor_13.toValue(value_0.right)));
  }
}

const _descriptor_14 = new _Either_0();

class _Maybe_0 {
  alignment() {
    return _descriptor_12.alignment().concat(_descriptor_11.alignment());
  }
  fromValue(value_0) {
    return {
      is_some: _descriptor_12.fromValue(value_0),
      value: _descriptor_11.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_12.toValue(value_0.is_some).concat(_descriptor_11.toValue(value_0.value));
  }
}

const _descriptor_15 = new _Maybe_0();

class _SendResult_0 {
  alignment() {
    return _descriptor_15.alignment().concat(_descriptor_11.alignment());
  }
  fromValue(value_0) {
    return {
      change: _descriptor_15.fromValue(value_0),
      sent: _descriptor_11.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_15.toValue(value_0.change).concat(_descriptor_11.toValue(value_0.sent));
  }
}

const _descriptor_16 = new _SendResult_0();

const _descriptor_17 = new __compactRuntime.CompactTypeField();

const _descriptor_18 = new __compactRuntime.CompactTypeVector(2, _descriptor_17);

const _descriptor_19 = new __compactRuntime.CompactTypeBytes(6);

class _CoinPreimage_0 {
  alignment() {
    return _descriptor_11.alignment().concat(_descriptor_12.alignment().concat(_descriptor_1.alignment().concat(_descriptor_19.alignment())));
  }
  fromValue(value_0) {
    return {
      info: _descriptor_11.fromValue(value_0),
      dataType: _descriptor_12.fromValue(value_0),
      data: _descriptor_1.fromValue(value_0),
      domain_sep: _descriptor_19.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_11.toValue(value_0.info).concat(_descriptor_12.toValue(value_0.dataType).concat(_descriptor_1.toValue(value_0.data).concat(_descriptor_19.toValue(value_0.domain_sep))));
  }
}

const _descriptor_20 = new _CoinPreimage_0();

class Contract {
  witnesses;
  constructor(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract constructor: expected 1 argument, received ${args_0.length}`);
    }
    const witnesses_0 = args_0[0];
    if (typeof(witnesses_0) !== 'object') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor is not an object');
    }
    this.witnesses = witnesses_0;
    this.circuits = {
      create: (...args_1) => {
        if (args_1.length !== 5) {
          throw new __compactRuntime.CompactError(`create: expected 5 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const contributor_0 = args_1[1];
        const sender_0 = args_1[2];
        const admin_0 = args_1[3];
        const coin_0 = args_1[4];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.originalState != undefined && contextOrig_0.transactionContext != undefined)) {
          __compactRuntime.type_error('create',
                                      'argument 1 (as invoked from Typescript)',
                                      'escrow.compact line 34 char 1',
                                      'CircuitContext',
                                      contextOrig_0)
        }
        if (!(typeof(contributor_0) === 'object' && contributor_0.bytes.buffer instanceof ArrayBuffer && contributor_0.bytes.BYTES_PER_ELEMENT === 1 && contributor_0.bytes.length === 32)) {
          __compactRuntime.type_error('create',
                                      'argument 1 (argument 2 as invoked from Typescript)',
                                      'escrow.compact line 34 char 1',
                                      'struct ZswapCoinPublicKey<bytes: Bytes<32>>',
                                      contributor_0)
        }
        if (!(typeof(sender_0) === 'object' && sender_0.bytes.buffer instanceof ArrayBuffer && sender_0.bytes.BYTES_PER_ELEMENT === 1 && sender_0.bytes.length === 32)) {
          __compactRuntime.type_error('create',
                                      'argument 2 (argument 3 as invoked from Typescript)',
                                      'escrow.compact line 34 char 1',
                                      'struct ZswapCoinPublicKey<bytes: Bytes<32>>',
                                      sender_0)
        }
        if (!(typeof(admin_0) === 'object' && admin_0.bytes.buffer instanceof ArrayBuffer && admin_0.bytes.BYTES_PER_ELEMENT === 1 && admin_0.bytes.length === 32)) {
          __compactRuntime.type_error('create',
                                      'argument 3 (argument 4 as invoked from Typescript)',
                                      'escrow.compact line 34 char 1',
                                      'struct ZswapCoinPublicKey<bytes: Bytes<32>>',
                                      admin_0)
        }
        if (!(typeof(coin_0) === 'object' && coin_0.nonce.buffer instanceof ArrayBuffer && coin_0.nonce.BYTES_PER_ELEMENT === 1 && coin_0.nonce.length === 32 && coin_0.color.buffer instanceof ArrayBuffer && coin_0.color.BYTES_PER_ELEMENT === 1 && coin_0.color.length === 32 && typeof(coin_0.value) === 'bigint' && coin_0.value >= 0n && coin_0.value <= 340282366920938463463374607431768211455n)) {
          __compactRuntime.type_error('create',
                                      'argument 4 (argument 5 as invoked from Typescript)',
                                      'escrow.compact line 34 char 1',
                                      'struct CoinInfo<nonce: Bytes<32>, color: Bytes<32>, value: Uint<0..340282366920938463463374607431768211455>>',
                                      coin_0)
        }
        const context = { ...contextOrig_0 };
        const partialProofData = {
          input: {
            value: _descriptor_2.toValue(contributor_0).concat(_descriptor_2.toValue(sender_0).concat(_descriptor_2.toValue(admin_0).concat(_descriptor_11.toValue(coin_0)))),
            alignment: _descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_11.alignment())))
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._create_0(context,
                                        partialProofData,
                                        contributor_0,
                                        sender_0,
                                        admin_0,
                                        coin_0);
        partialProofData.output = { value: _descriptor_0.toValue(result_0), alignment: _descriptor_0.alignment() };
        return { result: result_0, context: context, proofData: partialProofData };
      },
      release: (...args_1) => {
        if (args_1.length !== 3) {
          throw new __compactRuntime.CompactError(`release: expected 3 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const id_0 = args_1[1];
        const caller_0 = args_1[2];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.originalState != undefined && contextOrig_0.transactionContext != undefined)) {
          __compactRuntime.type_error('release',
                                      'argument 1 (as invoked from Typescript)',
                                      'escrow.compact line 80 char 1',
                                      'CircuitContext',
                                      contextOrig_0)
        }
        if (!(typeof(id_0) === 'bigint' && id_0 >= 0n && id_0 <= 4294967295n)) {
          __compactRuntime.type_error('release',
                                      'argument 1 (argument 2 as invoked from Typescript)',
                                      'escrow.compact line 80 char 1',
                                      'Uint<0..4294967295>',
                                      id_0)
        }
        if (!(typeof(caller_0) === 'object' && caller_0.bytes.buffer instanceof ArrayBuffer && caller_0.bytes.BYTES_PER_ELEMENT === 1 && caller_0.bytes.length === 32)) {
          __compactRuntime.type_error('release',
                                      'argument 2 (argument 3 as invoked from Typescript)',
                                      'escrow.compact line 80 char 1',
                                      'struct ZswapCoinPublicKey<bytes: Bytes<32>>',
                                      caller_0)
        }
        const context = { ...contextOrig_0 };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(id_0).concat(_descriptor_2.toValue(caller_0)),
            alignment: _descriptor_0.alignment().concat(_descriptor_2.alignment())
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._release_0(context,
                                         partialProofData,
                                         id_0,
                                         caller_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData };
      },
      refund: (...args_1) => {
        if (args_1.length !== 3) {
          throw new __compactRuntime.CompactError(`refund: expected 3 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const id_0 = args_1[1];
        const caller_0 = args_1[2];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.originalState != undefined && contextOrig_0.transactionContext != undefined)) {
          __compactRuntime.type_error('refund',
                                      'argument 1 (as invoked from Typescript)',
                                      'escrow.compact line 120 char 1',
                                      'CircuitContext',
                                      contextOrig_0)
        }
        if (!(typeof(id_0) === 'bigint' && id_0 >= 0n && id_0 <= 4294967295n)) {
          __compactRuntime.type_error('refund',
                                      'argument 1 (argument 2 as invoked from Typescript)',
                                      'escrow.compact line 120 char 1',
                                      'Uint<0..4294967295>',
                                      id_0)
        }
        if (!(typeof(caller_0) === 'object' && caller_0.bytes.buffer instanceof ArrayBuffer && caller_0.bytes.BYTES_PER_ELEMENT === 1 && caller_0.bytes.length === 32)) {
          __compactRuntime.type_error('refund',
                                      'argument 2 (argument 3 as invoked from Typescript)',
                                      'escrow.compact line 120 char 1',
                                      'struct ZswapCoinPublicKey<bytes: Bytes<32>>',
                                      caller_0)
        }
        const context = { ...contextOrig_0 };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(id_0).concat(_descriptor_2.toValue(caller_0)),
            alignment: _descriptor_0.alignment().concat(_descriptor_2.alignment())
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._refund_0(context,
                                        partialProofData,
                                        id_0,
                                        caller_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData };
      },
      vote: (...args_1) => {
        if (args_1.length !== 4) {
          throw new __compactRuntime.CompactError(`vote: expected 4 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const id_0 = args_1[1];
        const voter_0 = args_1[2];
        const vote_choice_0 = args_1[3];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.originalState != undefined && contextOrig_0.transactionContext != undefined)) {
          __compactRuntime.type_error('vote',
                                      'argument 1 (as invoked from Typescript)',
                                      'escrow.compact line 159 char 1',
                                      'CircuitContext',
                                      contextOrig_0)
        }
        if (!(typeof(id_0) === 'bigint' && id_0 >= 0n && id_0 <= 4294967295n)) {
          __compactRuntime.type_error('vote',
                                      'argument 1 (argument 2 as invoked from Typescript)',
                                      'escrow.compact line 159 char 1',
                                      'Uint<0..4294967295>',
                                      id_0)
        }
        if (!(typeof(voter_0) === 'object' && voter_0.bytes.buffer instanceof ArrayBuffer && voter_0.bytes.BYTES_PER_ELEMENT === 1 && voter_0.bytes.length === 32)) {
          __compactRuntime.type_error('vote',
                                      'argument 2 (argument 3 as invoked from Typescript)',
                                      'escrow.compact line 159 char 1',
                                      'struct ZswapCoinPublicKey<bytes: Bytes<32>>',
                                      voter_0)
        }
        if (!(typeof(vote_choice_0) === 'number' && vote_choice_0 >= 0 && vote_choice_0 <= 2)) {
          __compactRuntime.type_error('vote',
                                      'argument 3 (argument 4 as invoked from Typescript)',
                                      'escrow.compact line 159 char 1',
                                      'Enum<ESCROW_VOTE, none, release, refund>',
                                      vote_choice_0)
        }
        const context = { ...contextOrig_0 };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(id_0).concat(_descriptor_2.toValue(voter_0).concat(_descriptor_4.toValue(vote_choice_0))),
            alignment: _descriptor_0.alignment().concat(_descriptor_2.alignment().concat(_descriptor_4.alignment()))
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._vote_0(context,
                                      partialProofData,
                                      id_0,
                                      voter_0,
                                      vote_choice_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData };
      },
      dispute: (...args_1) => {
        if (args_1.length !== 3) {
          throw new __compactRuntime.CompactError(`dispute: expected 3 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const id_0 = args_1[1];
        const admin_0 = args_1[2];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.originalState != undefined && contextOrig_0.transactionContext != undefined)) {
          __compactRuntime.type_error('dispute',
                                      'argument 1 (as invoked from Typescript)',
                                      'escrow.compact line 315 char 1',
                                      'CircuitContext',
                                      contextOrig_0)
        }
        if (!(typeof(id_0) === 'bigint' && id_0 >= 0n && id_0 <= 4294967295n)) {
          __compactRuntime.type_error('dispute',
                                      'argument 1 (argument 2 as invoked from Typescript)',
                                      'escrow.compact line 315 char 1',
                                      'Uint<0..4294967295>',
                                      id_0)
        }
        if (!(typeof(admin_0) === 'object' && admin_0.bytes.buffer instanceof ArrayBuffer && admin_0.bytes.BYTES_PER_ELEMENT === 1 && admin_0.bytes.length === 32)) {
          __compactRuntime.type_error('dispute',
                                      'argument 2 (argument 3 as invoked from Typescript)',
                                      'escrow.compact line 315 char 1',
                                      'struct ZswapCoinPublicKey<bytes: Bytes<32>>',
                                      admin_0)
        }
        const context = { ...contextOrig_0 };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(id_0).concat(_descriptor_2.toValue(admin_0)),
            alignment: _descriptor_0.alignment().concat(_descriptor_2.alignment())
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._dispute_0(context,
                                         partialProofData,
                                         id_0,
                                         admin_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData };
      }
    };
    this.impureCircuits = {
      create: this.circuits.create,
      release: this.circuits.release,
      refund: this.circuits.refund,
      vote: this.circuits.vote,
      dispute: this.circuits.dispute
    };
  }
  initialState(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 1 argument (as invoked from Typescript), received ${args_0.length}`);
    }
    const constructorContext_0 = args_0[0];
    if (typeof(constructorContext_0) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'constructorContext' in argument 1 (as invoked from Typescript) to be an object`);
    }
    if (!('initialZswapLocalState' in constructorContext_0)) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript)`);
    }
    if (typeof(constructorContext_0.initialZswapLocalState) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript) to be an object`);
    }
    const state_0 = new __compactRuntime.ContractState();
    let stateValue_0 = __compactRuntime.StateValue.newArray();
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    state_0.data = stateValue_0;
    state_0.setOperation('create', new __compactRuntime.ContractOperation());
    state_0.setOperation('release', new __compactRuntime.ContractOperation());
    state_0.setOperation('refund', new __compactRuntime.ContractOperation());
    state_0.setOperation('vote', new __compactRuntime.ContractOperation());
    state_0.setOperation('dispute', new __compactRuntime.ContractOperation());
    const context = {
      originalState: state_0,
      currentPrivateState: constructorContext_0.initialPrivateState,
      currentZswapLocalState: constructorContext_0.initialZswapLocalState,
      transactionContext: new __compactRuntime.QueryContext(state_0.data, __compactRuntime.dummyContractAddress())
    };
    const partialProofData = {
      input: { value: [], alignment: [] },
      output: undefined,
      publicTranscript: [],
      privateTranscriptOutputs: []
    };
    Contract._query(context,
                    partialProofData,
                    [
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(0n),
                                                                            alignment: _descriptor_5.alignment() }).encode() } },
                     { push: { storage: true,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(0n),
                                                                            alignment: _descriptor_0.alignment() }).encode() } },
                     { ins: { cached: false, n: 1 } }]);
    Contract._query(context,
                    partialProofData,
                    [
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(1n),
                                                                            alignment: _descriptor_5.alignment() }).encode() } },
                     { push: { storage: true,
                               value: __compactRuntime.StateValue.newMap(
                                        new __compactRuntime.StateMap()
                                      ).encode() } },
                     { ins: { cached: false, n: 1 } }]);
    Contract._query(context,
                    partialProofData,
                    [
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(2n),
                                                                            alignment: _descriptor_5.alignment() }).encode() } },
                     { push: { storage: true,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_10.toValue({ nonce: new Uint8Array(32), color: new Uint8Array(32), value: 0n, mt_index: 0n }),
                                                                            alignment: _descriptor_10.alignment() }).encode() } },
                     { ins: { cached: false, n: 1 } }]);
    const tmp_0 = 0n;
    Contract._query(context,
                    partialProofData,
                    [
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(0n),
                                                                            alignment: _descriptor_5.alignment() }).encode() } },
                     { push: { storage: true,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(tmp_0),
                                                                            alignment: _descriptor_0.alignment() }).encode() } },
                     { ins: { cached: false, n: 1 } }]);
    state_0.data = context.transactionContext.state;
    return {
      currentContractState: state_0,
      currentPrivateState: context.currentPrivateState,
      currentZswapLocalState: context.currentZswapLocalState
    }
  }
  _some_0(value_0) { return { is_some: true, value: value_0 }; }
  _none_0() {
    return { is_some: false,
             value:
               { nonce: new Uint8Array(32), color: new Uint8Array(32), value: 0n } };
  }
  _left_0(value_0) {
    return { is_left: true, left: value_0, right: { bytes: new Uint8Array(32) } };
  }
  _right_0(value_0) {
    return { is_left: false, left: { bytes: new Uint8Array(32) }, right: value_0 };
  }
  _transientHash_0(value_0) {
    const result_0 = __compactRuntime.transientHash(_descriptor_18, value_0);
    return result_0;
  }
  _persistentHash_0(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_20, value_0);
    return result_0;
  }
  _degradeToTransient_0(x_0) {
    const result_0 = __compactRuntime.degradeToTransient(x_0);
    return result_0;
  }
  _upgradeFromTransient_0(x_0) {
    const result_0 = __compactRuntime.upgradeFromTransient(x_0);
    return result_0;
  }
  _createZswapInput_0(context, partialProofData, coin_0) {
    const result_0 = __compactRuntime.createZswapInput(context, coin_0);
    partialProofData.privateTranscriptOutputs.push({
      value: [],
      alignment: []
    });
    return result_0;
  }
  _createZswapOutput_0(context, partialProofData, coin_0, recipient_0) {
    const result_0 = __compactRuntime.createZswapOutput(context,
                                                        coin_0,
                                                        recipient_0);
    partialProofData.privateTranscriptOutputs.push({
      value: [],
      alignment: []
    });
    return result_0;
  }
  _receive_0(context, partialProofData, coin_0) {
    const recipient_0 = this._right_0(_descriptor_13.fromValue(Contract._query(context,
                                                                               partialProofData,
                                                                               [
                                                                                { dup: { n: 2 } },
                                                                                { idx: { cached: true,
                                                                                         pushPath: false,
                                                                                         path: [
                                                                                                { tag: 'value',
                                                                                                  value: { value: _descriptor_5.toValue(0n),
                                                                                                           alignment: _descriptor_5.alignment() } }] } },
                                                                                { popeq: { cached: true,
                                                                                           result: undefined } }]).value));
    this._createZswapOutput_0(context, partialProofData, coin_0, recipient_0);
    const tmp_0 = this._coinCommitment_0(coin_0, recipient_0);
    Contract._query(context,
                    partialProofData,
                    [
                     { swap: { n: 0 } },
                     { idx: { cached: true,
                              pushPath: true,
                              path: [
                                     { tag: 'value',
                                       value: { value: _descriptor_5.toValue(1n),
                                                alignment: _descriptor_5.alignment() } }] } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_0),
                                                                            alignment: _descriptor_1.alignment() }).encode() } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newNull().encode() } },
                     { ins: { cached: true, n: 2 } },
                     { swap: { n: 0 } }]);
    return [];
  }
  _send_0(context, partialProofData, input_0, recipient_0, value_0) {
    const selfAddr_0 = _descriptor_13.fromValue(Contract._query(context,
                                                                partialProofData,
                                                                [
                                                                 { dup: { n: 2 } },
                                                                 { idx: { cached: true,
                                                                          pushPath: false,
                                                                          path: [
                                                                                 { tag: 'value',
                                                                                   value: { value: _descriptor_5.toValue(0n),
                                                                                            alignment: _descriptor_5.alignment() } }] } },
                                                                 { popeq: { cached: true,
                                                                            result: undefined } }]).value);
    this._createZswapInput_0(context, partialProofData, input_0);
    const tmp_0 = this._coinNullifier_0(this._downcastQualifiedCoin_0(input_0),
                                        selfAddr_0);
    Contract._query(context,
                    partialProofData,
                    [
                     { swap: { n: 0 } },
                     { idx: { cached: true,
                              pushPath: true,
                              path: [
                                     { tag: 'value',
                                       value: { value: _descriptor_5.toValue(0n),
                                                alignment: _descriptor_5.alignment() } }] } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_0),
                                                                            alignment: _descriptor_1.alignment() }).encode() } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newNull().encode() } },
                     { ins: { cached: true, n: 2 } },
                     { swap: { n: 0 } }]);
    let t_0;
    const change_0 = (t_0 = input_0.value,
                      (__compactRuntime.assert(!(t_0 < value_0),
                                               'result of subtraction would be negative'),
                       t_0 - value_0));
    const output_0 = { nonce:
                         this._upgradeFromTransient_0(this._transientHash_0([__compactRuntime.convertBytesToField(28,
                                                                                                                  new Uint8Array([109, 105, 100, 110, 105, 103, 104, 116, 58, 107, 101, 114, 110, 101, 108, 58, 110, 111, 110, 99, 101, 95, 101, 118, 111, 108, 118, 101]),
                                                                                                                  '<standard library>'),
                                                                             this._degradeToTransient_0(input_0.nonce)])),
                       color: input_0.color,
                       value: value_0 };
    this._createZswapOutput_0(context, partialProofData, output_0, recipient_0);
    const tmp_1 = this._coinCommitment_0(output_0, recipient_0);
    Contract._query(context,
                    partialProofData,
                    [
                     { swap: { n: 0 } },
                     { idx: { cached: true,
                              pushPath: true,
                              path: [
                                     { tag: 'value',
                                       value: { value: _descriptor_5.toValue(2n),
                                                alignment: _descriptor_5.alignment() } }] } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_1),
                                                                            alignment: _descriptor_1.alignment() }).encode() } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newNull().encode() } },
                     { ins: { cached: true, n: 2 } },
                     { swap: { n: 0 } }]);
    if (this._equal_0(change_0, 0n)) {
      return { change: this._none_0(), sent: output_0 };
    } else {
      const changeCoin_0 = { nonce:
                               this._upgradeFromTransient_0(this._transientHash_0([__compactRuntime.convertBytesToField(30,
                                                                                                                        new Uint8Array([109, 105, 100, 110, 105, 103, 104, 116, 58, 107, 101, 114, 110, 101, 108, 58, 110, 111, 110, 99, 101, 95, 101, 118, 111, 108, 118, 101, 47, 50]),
                                                                                                                        '<standard library>'),
                                                                                   this._degradeToTransient_0(input_0.nonce)])),
                             color: input_0.color,
                             value: change_0 };
      this._createZswapOutput_0(context,
                                partialProofData,
                                changeCoin_0,
                                this._right_0(selfAddr_0));
      const cm_0 = this._coinCommitment_0(changeCoin_0,
                                          this._right_0(selfAddr_0));
      Contract._query(context,
                      partialProofData,
                      [
                       { swap: { n: 0 } },
                       { idx: { cached: true,
                                pushPath: true,
                                path: [
                                       { tag: 'value',
                                         value: { value: _descriptor_5.toValue(2n),
                                                  alignment: _descriptor_5.alignment() } }] } },
                       { push: { storage: false,
                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(cm_0),
                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                       { push: { storage: false,
                                 value: __compactRuntime.StateValue.newNull().encode() } },
                       { ins: { cached: true, n: 2 } },
                       { swap: { n: 0 } }]);
      Contract._query(context,
                      partialProofData,
                      [
                       { swap: { n: 0 } },
                       { idx: { cached: true,
                                pushPath: true,
                                path: [
                                       { tag: 'value',
                                         value: { value: _descriptor_5.toValue(1n),
                                                  alignment: _descriptor_5.alignment() } }] } },
                       { push: { storage: false,
                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(cm_0),
                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                       { push: { storage: false,
                                 value: __compactRuntime.StateValue.newNull().encode() } },
                       { ins: { cached: true, n: 2 } },
                       { swap: { n: 0 } }]);
      return { change: this._some_0(changeCoin_0), sent: output_0 };
    }
  }
  _downcastQualifiedCoin_0(coin_0) {
    return { nonce: coin_0.nonce, color: coin_0.color, value: coin_0.value };
  }
  _coinCommitment_0(coin_0, recipient_0) {
    return this._persistentHash_0({ info: coin_0,
                                    dataType: recipient_0.is_left,
                                    data:
                                      recipient_0.is_left ?
                                      recipient_0.left.bytes :
                                      recipient_0.right.bytes,
                                    domain_sep:
                                      new Uint8Array([109, 100, 110, 58, 99, 99]) });
  }
  _coinNullifier_0(coin_0, addr_0) {
    return this._persistentHash_0({ info: coin_0,
                                    dataType: false,
                                    data: addr_0.bytes,
                                    domain_sep:
                                      new Uint8Array([109, 100, 110, 58, 99, 110]) });
  }
  _create_0(context, partialProofData, contributor_0, sender_0, admin_0, coin_0)
  {
    __compactRuntime.assert(!this._equal_1(contributor_0, sender_0),
                            'Contributor and sender must differ');
    __compactRuntime.assert(!this._equal_2(contributor_0, admin_0),
                            'Contributor and admin must differ');
    __compactRuntime.assert(!this._equal_3(sender_0, admin_0),
                            'Sender and admin must differ');
    this._receive_0(context, partialProofData, coin_0);
    const contractAddress_0 = this._right_0(_descriptor_13.fromValue(Contract._query(context,
                                                                                     partialProofData,
                                                                                     [
                                                                                      { dup: { n: 2 } },
                                                                                      { idx: { cached: true,
                                                                                               pushPath: false,
                                                                                               path: [
                                                                                                      { tag: 'value',
                                                                                                        value: { value: _descriptor_5.toValue(0n),
                                                                                                                 alignment: _descriptor_5.alignment() } }] } },
                                                                                      { popeq: { cached: true,
                                                                                                 result: undefined } }]).value));
    __compactRuntime.hasCoinCommitment(context, coin_0, contractAddress_0) ? Contract._query(context,
                                                                                             partialProofData,
                                                                                             [
                                                                                              { push: { storage: false,
                                                                                                        value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(2n),
                                                                                                                                                     alignment: _descriptor_5.alignment() }).encode() } },
                                                                                              { dup: { n: 3 } },
                                                                                              { push: { storage: false,
                                                                                                        value: __compactRuntime.StateValue.newCell(__compactRuntime.coinCommitment(
                                                                                                                                                     { value: _descriptor_11.toValue(coin_0),
                                                                                                                                                       alignment: _descriptor_11.alignment() },
                                                                                                                                                     { value: _descriptor_14.toValue(contractAddress_0),
                                                                                                                                                       alignment: _descriptor_14.alignment() }
                                                                                                                                                   )).encode() } },
                                                                                              { idx: { cached: true,
                                                                                                       pushPath: false,
                                                                                                       path: [
                                                                                                              { tag: 'value',
                                                                                                                value: { value: _descriptor_5.toValue(1n),
                                                                                                                         alignment: _descriptor_5.alignment() } },
                                                                                                              { tag: 'stack' }] } },
                                                                                              { push: { storage: false,
                                                                                                        value: __compactRuntime.StateValue.newCell({ value: _descriptor_11.toValue(coin_0),
                                                                                                                                                     alignment: _descriptor_11.alignment() }).encode() } },
                                                                                              { swap: { n: 0 } },
                                                                                              { concat: { cached: true,
                                                                                                          n: 91 } },
                                                                                              { ins: { cached: false,
                                                                                                       n: 1 } }]) : (() => { throw new __compactRuntime.CompactError(`escrow.compact line 50 char 5: Coin commitment not found. Check the coin has been received (or call 'createZswapOutput')`); })();
    const tmp_0 = ((t1) => {
                    if (t1 > 4294967295n) {
                      throw new __compactRuntime.CompactError('escrow.compact line 53 char 22: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 4294967295');
                    }
                    return t1;
                  })(_descriptor_0.fromValue(Contract._query(context,
                                                             partialProofData,
                                                             [
                                                              { dup: { n: 0 } },
                                                              { idx: { cached: false,
                                                                       pushPath: false,
                                                                       path: [
                                                                              { tag: 'value',
                                                                                value: { value: _descriptor_5.toValue(0n),
                                                                                         alignment: _descriptor_5.alignment() } }] } },
                                                              { popeq: { cached: false,
                                                                         result: undefined } }]).value)
                     +
                     1n);
    Contract._query(context,
                    partialProofData,
                    [
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(0n),
                                                                            alignment: _descriptor_5.alignment() }).encode() } },
                     { push: { storage: true,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(tmp_0),
                                                                            alignment: _descriptor_0.alignment() }).encode() } },
                     { ins: { cached: false, n: 1 } }]);
    const newEscrow_0 = { contributor: contributor_0,
                          sender: sender_0,
                          admin: admin_0,
                          voter1: contributor_0,
                          voter2: contributor_0,
                          voter3: contributor_0,
                          voter1_set: 0n,
                          voter2_set: 0n,
                          voter3_set: 0n,
                          vote1: 0,
                          vote2: 0,
                          vote3: 0,
                          release_votes: 0n,
                          refund_votes: 0n,
                          state: 0,
                          amount: coin_0.value };
    const tmp_1 = _descriptor_0.fromValue(Contract._query(context,
                                                          partialProofData,
                                                          [
                                                           { dup: { n: 0 } },
                                                           { idx: { cached: false,
                                                                    pushPath: false,
                                                                    path: [
                                                                           { tag: 'value',
                                                                             value: { value: _descriptor_5.toValue(0n),
                                                                                      alignment: _descriptor_5.alignment() } }] } },
                                                           { popeq: { cached: false,
                                                                      result: undefined } }]).value);
    Contract._query(context,
                    partialProofData,
                    [
                     { idx: { cached: false,
                              pushPath: true,
                              path: [
                                     { tag: 'value',
                                       value: { value: _descriptor_5.toValue(1n),
                                                alignment: _descriptor_5.alignment() } }] } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(tmp_1),
                                                                            alignment: _descriptor_0.alignment() }).encode() } },
                     { push: { storage: true,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(newEscrow_0),
                                                                            alignment: _descriptor_8.alignment() }).encode() } },
                     { ins: { cached: false, n: 1 } },
                     { ins: { cached: true, n: 1 } }]);
    return _descriptor_0.fromValue(Contract._query(context,
                                                   partialProofData,
                                                   [
                                                    { dup: { n: 0 } },
                                                    { idx: { cached: false,
                                                             pushPath: false,
                                                             path: [
                                                                    { tag: 'value',
                                                                      value: { value: _descriptor_5.toValue(0n),
                                                                               alignment: _descriptor_5.alignment() } }] } },
                                                    { popeq: { cached: false,
                                                               result: undefined } }]).value);
  }
  _release_0(context, partialProofData, id_0, caller_0) {
    const e_0 = _descriptor_8.fromValue(Contract._query(context,
                                                        partialProofData,
                                                        [
                                                         { dup: { n: 0 } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_5.toValue(1n),
                                                                                    alignment: _descriptor_5.alignment() } }] } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_0.toValue(id_0),
                                                                                    alignment: _descriptor_0.alignment() } }] } },
                                                         { popeq: { cached: false,
                                                                    result: undefined } }]).value);
    __compactRuntime.assert(e_0.state === 0, 'Escrow not active');
    const c_0 = caller_0;
    __compactRuntime.assert(this._equal_4(c_0, e_0.sender)
                            ||
                            this._equal_5(c_0, e_0.admin),
                            'Only sender or admin can release');
    const recipient_0 = this._left_0(e_0.contributor);
    const sendResult_0 = this._send_0(context,
                                      partialProofData,
                                      _descriptor_10.fromValue(Contract._query(context,
                                                                               partialProofData,
                                                                               [
                                                                                { dup: { n: 0 } },
                                                                                { idx: { cached: false,
                                                                                         pushPath: false,
                                                                                         path: [
                                                                                                { tag: 'value',
                                                                                                  value: { value: _descriptor_5.toValue(2n),
                                                                                                           alignment: _descriptor_5.alignment() } }] } },
                                                                                { popeq: { cached: false,
                                                                                           result: undefined } }]).value),
                                      recipient_0,
                                      e_0.amount);
    __compactRuntime.assert(this._equal_6(sendResult_0.sent.value, e_0.amount),
                            'Failed to send release payment');
    if (sendResult_0.change.is_some) {
      const contractAddress_0 = this._right_0(_descriptor_13.fromValue(Contract._query(context,
                                                                                       partialProofData,
                                                                                       [
                                                                                        { dup: { n: 2 } },
                                                                                        { idx: { cached: true,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_5.toValue(0n),
                                                                                                                   alignment: _descriptor_5.alignment() } }] } },
                                                                                        { popeq: { cached: true,
                                                                                                   result: undefined } }]).value));
      const tmp_0 = sendResult_0.change.value;
      __compactRuntime.hasCoinCommitment(context, tmp_0, contractAddress_0) ? Contract._query(context,
                                                                                              partialProofData,
                                                                                              [
                                                                                               { push: { storage: false,
                                                                                                         value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(2n),
                                                                                                                                                      alignment: _descriptor_5.alignment() }).encode() } },
                                                                                               { dup: { n: 3 } },
                                                                                               { push: { storage: false,
                                                                                                         value: __compactRuntime.StateValue.newCell(__compactRuntime.coinCommitment(
                                                                                                                                                      { value: _descriptor_11.toValue(tmp_0),
                                                                                                                                                        alignment: _descriptor_11.alignment() },
                                                                                                                                                      { value: _descriptor_14.toValue(contractAddress_0),
                                                                                                                                                        alignment: _descriptor_14.alignment() }
                                                                                                                                                    )).encode() } },
                                                                                               { idx: { cached: true,
                                                                                                        pushPath: false,
                                                                                                        path: [
                                                                                                               { tag: 'value',
                                                                                                                 value: { value: _descriptor_5.toValue(1n),
                                                                                                                          alignment: _descriptor_5.alignment() } },
                                                                                                               { tag: 'stack' }] } },
                                                                                               { push: { storage: false,
                                                                                                         value: __compactRuntime.StateValue.newCell({ value: _descriptor_11.toValue(tmp_0),
                                                                                                                                                      alignment: _descriptor_11.alignment() }).encode() } },
                                                                                               { swap: { n: 0 } },
                                                                                               { concat: { cached: true,
                                                                                                           n: 91 } },
                                                                                               { ins: { cached: false,
                                                                                                        n: 1 } }]) : (() => { throw new __compactRuntime.CompactError(`escrow.compact line 92 char 9: Coin commitment not found. Check the coin has been received (or call 'createZswapOutput')`); })();
    } else {
      Contract._query(context,
                      partialProofData,
                      [
                       { push: { storage: false,
                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(2n),
                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                       { push: { storage: true,
                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_10.toValue({ nonce: new Uint8Array(32), color: new Uint8Array(32), value: 0n, mt_index: 0n }),
                                                                              alignment: _descriptor_10.alignment() }).encode() } },
                       { ins: { cached: false, n: 1 } }]);
    }
    const updated_0 = { contributor: e_0.contributor,
                        sender: e_0.sender,
                        admin: e_0.admin,
                        voter1: e_0.voter1,
                        voter2: e_0.voter2,
                        voter3: e_0.voter3,
                        voter1_set: e_0.voter1_set,
                        voter2_set: e_0.voter2_set,
                        voter3_set: e_0.voter3_set,
                        vote1: e_0.vote1,
                        vote2: e_0.vote2,
                        vote3: e_0.vote3,
                        release_votes: e_0.release_votes,
                        refund_votes: e_0.refund_votes,
                        state: 1,
                        amount: e_0.amount };
    Contract._query(context,
                    partialProofData,
                    [
                     { idx: { cached: false,
                              pushPath: true,
                              path: [
                                     { tag: 'value',
                                       value: { value: _descriptor_5.toValue(1n),
                                                alignment: _descriptor_5.alignment() } }] } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(id_0),
                                                                            alignment: _descriptor_0.alignment() }).encode() } },
                     { push: { storage: true,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(updated_0),
                                                                            alignment: _descriptor_8.alignment() }).encode() } },
                     { ins: { cached: false, n: 1 } },
                     { ins: { cached: true, n: 1 } }]);
    return [];
  }
  _refund_0(context, partialProofData, id_0, caller_0) {
    const e_0 = _descriptor_8.fromValue(Contract._query(context,
                                                        partialProofData,
                                                        [
                                                         { dup: { n: 0 } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_5.toValue(1n),
                                                                                    alignment: _descriptor_5.alignment() } }] } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_0.toValue(id_0),
                                                                                    alignment: _descriptor_0.alignment() } }] } },
                                                         { popeq: { cached: false,
                                                                    result: undefined } }]).value);
    __compactRuntime.assert(e_0.state === 0, 'Escrow not active');
    __compactRuntime.assert(this._equal_7(caller_0, e_0.admin),
                            'Only admin can refund directly');
    const recipient_0 = this._left_0(e_0.sender);
    const sendResult_0 = this._send_0(context,
                                      partialProofData,
                                      _descriptor_10.fromValue(Contract._query(context,
                                                                               partialProofData,
                                                                               [
                                                                                { dup: { n: 0 } },
                                                                                { idx: { cached: false,
                                                                                         pushPath: false,
                                                                                         path: [
                                                                                                { tag: 'value',
                                                                                                  value: { value: _descriptor_5.toValue(2n),
                                                                                                           alignment: _descriptor_5.alignment() } }] } },
                                                                                { popeq: { cached: false,
                                                                                           result: undefined } }]).value),
                                      recipient_0,
                                      e_0.amount);
    __compactRuntime.assert(this._equal_8(sendResult_0.sent.value, e_0.amount),
                            'Failed to send refund');
    if (sendResult_0.change.is_some) {
      const contractAddress_0 = this._right_0(_descriptor_13.fromValue(Contract._query(context,
                                                                                       partialProofData,
                                                                                       [
                                                                                        { dup: { n: 2 } },
                                                                                        { idx: { cached: true,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_5.toValue(0n),
                                                                                                                   alignment: _descriptor_5.alignment() } }] } },
                                                                                        { popeq: { cached: true,
                                                                                                   result: undefined } }]).value));
      const tmp_0 = sendResult_0.change.value;
      __compactRuntime.hasCoinCommitment(context, tmp_0, contractAddress_0) ? Contract._query(context,
                                                                                              partialProofData,
                                                                                              [
                                                                                               { push: { storage: false,
                                                                                                         value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(2n),
                                                                                                                                                      alignment: _descriptor_5.alignment() }).encode() } },
                                                                                               { dup: { n: 3 } },
                                                                                               { push: { storage: false,
                                                                                                         value: __compactRuntime.StateValue.newCell(__compactRuntime.coinCommitment(
                                                                                                                                                      { value: _descriptor_11.toValue(tmp_0),
                                                                                                                                                        alignment: _descriptor_11.alignment() },
                                                                                                                                                      { value: _descriptor_14.toValue(contractAddress_0),
                                                                                                                                                        alignment: _descriptor_14.alignment() }
                                                                                                                                                    )).encode() } },
                                                                                               { idx: { cached: true,
                                                                                                        pushPath: false,
                                                                                                        path: [
                                                                                                               { tag: 'value',
                                                                                                                 value: { value: _descriptor_5.toValue(1n),
                                                                                                                          alignment: _descriptor_5.alignment() } },
                                                                                                               { tag: 'stack' }] } },
                                                                                               { push: { storage: false,
                                                                                                         value: __compactRuntime.StateValue.newCell({ value: _descriptor_11.toValue(tmp_0),
                                                                                                                                                      alignment: _descriptor_11.alignment() }).encode() } },
                                                                                               { swap: { n: 0 } },
                                                                                               { concat: { cached: true,
                                                                                                           n: 91 } },
                                                                                               { ins: { cached: false,
                                                                                                        n: 1 } }]) : (() => { throw new __compactRuntime.CompactError(`escrow.compact line 131 char 9: Coin commitment not found. Check the coin has been received (or call 'createZswapOutput')`); })();
    } else {
      Contract._query(context,
                      partialProofData,
                      [
                       { push: { storage: false,
                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(2n),
                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                       { push: { storage: true,
                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_10.toValue({ nonce: new Uint8Array(32), color: new Uint8Array(32), value: 0n, mt_index: 0n }),
                                                                              alignment: _descriptor_10.alignment() }).encode() } },
                       { ins: { cached: false, n: 1 } }]);
    }
    const updated_0 = { contributor: e_0.contributor,
                        sender: e_0.sender,
                        admin: e_0.admin,
                        voter1: e_0.voter1,
                        voter2: e_0.voter2,
                        voter3: e_0.voter3,
                        voter1_set: e_0.voter1_set,
                        voter2_set: e_0.voter2_set,
                        voter3_set: e_0.voter3_set,
                        vote1: e_0.vote1,
                        vote2: e_0.vote2,
                        vote3: e_0.vote3,
                        release_votes: e_0.release_votes,
                        refund_votes: e_0.refund_votes,
                        state: 2,
                        amount: e_0.amount };
    Contract._query(context,
                    partialProofData,
                    [
                     { idx: { cached: false,
                              pushPath: true,
                              path: [
                                     { tag: 'value',
                                       value: { value: _descriptor_5.toValue(1n),
                                                alignment: _descriptor_5.alignment() } }] } },
                     { push: { storage: false,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(id_0),
                                                                            alignment: _descriptor_0.alignment() }).encode() } },
                     { push: { storage: true,
                               value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(updated_0),
                                                                            alignment: _descriptor_8.alignment() }).encode() } },
                     { ins: { cached: false, n: 1 } },
                     { ins: { cached: true, n: 1 } }]);
    return [];
  }
  _vote_0(context, partialProofData, id_0, voter_0, vote_choice_0) {
    const e_0 = _descriptor_8.fromValue(Contract._query(context,
                                                        partialProofData,
                                                        [
                                                         { dup: { n: 0 } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_5.toValue(1n),
                                                                                    alignment: _descriptor_5.alignment() } }] } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_0.toValue(id_0),
                                                                                    alignment: _descriptor_0.alignment() } }] } },
                                                         { popeq: { cached: false,
                                                                    result: undefined } }]).value);
    __compactRuntime.assert(e_0.state === 0, 'Escrow not active');
    const v_0 = voter_0;
    const choice_0 = vote_choice_0;
    __compactRuntime.assert(!this._equal_9(v_0, e_0.contributor)
                            &&
                            !this._equal_10(v_0, e_0.sender),
                            'Voter must differ from sender and contributor');
    __compactRuntime.assert(choice_0 !== 0, 'Vote must be release or refund');
    if (this._equal_11(e_0.voter1_set, 1n) && this._equal_12(e_0.voter1, v_0)) {
      __compactRuntime.assert(e_0.vote1 === 0, 'Voter already voted');
      const updated_0 = { contributor: e_0.contributor,
                          sender: e_0.sender,
                          admin: e_0.admin,
                          voter1: e_0.voter1,
                          voter2: e_0.voter2,
                          voter3: e_0.voter3,
                          voter1_set: e_0.voter1_set,
                          voter2_set: e_0.voter2_set,
                          voter3_set: e_0.voter3_set,
                          vote1: choice_0,
                          vote2: e_0.vote2,
                          vote3: e_0.vote3,
                          release_votes:
                            choice_0 === 1 ?
                            ((t1) => {
                              if (t1 > 255n) {
                                throw new __compactRuntime.CompactError('escrow.compact line 184 char 60: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                              }
                              return t1;
                            })(e_0.release_votes + 1n)
                            :
                            e_0.release_votes,
                          refund_votes:
                            choice_0 === 2 ?
                            ((t1) => {
                              if (t1 > 255n) {
                                throw new __compactRuntime.CompactError('escrow.compact line 185 char 58: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                              }
                              return t1;
                            })(e_0.refund_votes + 1n)
                            :
                            e_0.refund_votes,
                          state: e_0.state,
                          amount: e_0.amount };
      Contract._query(context,
                      partialProofData,
                      [
                       { idx: { cached: false,
                                pushPath: true,
                                path: [
                                       { tag: 'value',
                                         value: { value: _descriptor_5.toValue(1n),
                                                  alignment: _descriptor_5.alignment() } }] } },
                       { push: { storage: false,
                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(id_0),
                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                       { push: { storage: true,
                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(updated_0),
                                                                              alignment: _descriptor_8.alignment() }).encode() } },
                       { ins: { cached: false, n: 1 } },
                       { ins: { cached: true, n: 1 } }]);
      return [];
    } else {
      if (this._equal_13(e_0.voter2_set, 1n) && this._equal_14(e_0.voter2, v_0))
      {
        __compactRuntime.assert(e_0.vote2 === 0, 'Voter already voted');
        const updated_1 = { contributor: e_0.contributor,
                            sender: e_0.sender,
                            admin: e_0.admin,
                            voter1: e_0.voter1,
                            voter2: e_0.voter2,
                            voter3: e_0.voter3,
                            voter1_set: e_0.voter1_set,
                            voter2_set: e_0.voter2_set,
                            voter3_set: e_0.voter3_set,
                            vote1: e_0.vote1,
                            vote2: choice_0,
                            vote3: e_0.vote3,
                            release_votes:
                              choice_0 === 1 ?
                              ((t1) => {
                                if (t1 > 255n) {
                                  throw new __compactRuntime.CompactError('escrow.compact line 208 char 60: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                }
                                return t1;
                              })(e_0.release_votes + 1n)
                              :
                              e_0.release_votes,
                            refund_votes:
                              choice_0 === 2 ?
                              ((t1) => {
                                if (t1 > 255n) {
                                  throw new __compactRuntime.CompactError('escrow.compact line 209 char 58: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                }
                                return t1;
                              })(e_0.refund_votes + 1n)
                              :
                              e_0.refund_votes,
                            state: e_0.state,
                            amount: e_0.amount };
        Contract._query(context,
                        partialProofData,
                        [
                         { idx: { cached: false,
                                  pushPath: true,
                                  path: [
                                         { tag: 'value',
                                           value: { value: _descriptor_5.toValue(1n),
                                                    alignment: _descriptor_5.alignment() } }] } },
                         { push: { storage: false,
                                   value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(id_0),
                                                                                alignment: _descriptor_0.alignment() }).encode() } },
                         { push: { storage: true,
                                   value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(updated_1),
                                                                                alignment: _descriptor_8.alignment() }).encode() } },
                         { ins: { cached: false, n: 1 } },
                         { ins: { cached: true, n: 1 } }]);
        return [];
      } else {
        if (this._equal_15(e_0.voter3_set, 1n)
            &&
            this._equal_16(e_0.voter3, v_0))
        {
          __compactRuntime.assert(e_0.vote3 === 0, 'Voter already voted');
          const updated_2 = { contributor: e_0.contributor,
                              sender: e_0.sender,
                              admin: e_0.admin,
                              voter1: e_0.voter1,
                              voter2: e_0.voter2,
                              voter3: e_0.voter3,
                              voter1_set: e_0.voter1_set,
                              voter2_set: e_0.voter2_set,
                              voter3_set: e_0.voter3_set,
                              vote1: e_0.vote1,
                              vote2: e_0.vote2,
                              vote3: choice_0,
                              release_votes:
                                choice_0 === 1 ?
                                ((t1) => {
                                  if (t1 > 255n) {
                                    throw new __compactRuntime.CompactError('escrow.compact line 232 char 60: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                  }
                                  return t1;
                                })(e_0.release_votes + 1n)
                                :
                                e_0.release_votes,
                              refund_votes:
                                choice_0 === 2 ?
                                ((t1) => {
                                  if (t1 > 255n) {
                                    throw new __compactRuntime.CompactError('escrow.compact line 233 char 58: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                  }
                                  return t1;
                                })(e_0.refund_votes + 1n)
                                :
                                e_0.refund_votes,
                              state: e_0.state,
                              amount: e_0.amount };
          Contract._query(context,
                          partialProofData,
                          [
                           { idx: { cached: false,
                                    pushPath: true,
                                    path: [
                                           { tag: 'value',
                                             value: { value: _descriptor_5.toValue(1n),
                                                      alignment: _descriptor_5.alignment() } }] } },
                           { push: { storage: false,
                                     value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(id_0),
                                                                                  alignment: _descriptor_0.alignment() }).encode() } },
                           { push: { storage: true,
                                     value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(updated_2),
                                                                                  alignment: _descriptor_8.alignment() }).encode() } },
                           { ins: { cached: false, n: 1 } },
                           { ins: { cached: true, n: 1 } }]);
          return [];
        } else {
          if (this._equal_17(e_0.voter1_set, 0n)) {
            const updated_3 = { contributor: e_0.contributor,
                                sender: e_0.sender,
                                admin: e_0.admin,
                                voter1: v_0,
                                voter2: e_0.voter2,
                                voter3: e_0.voter3,
                                voter1_set: 1n,
                                voter2_set: e_0.voter2_set,
                                voter3_set: e_0.voter3_set,
                                vote1: choice_0,
                                vote2: e_0.vote2,
                                vote3: e_0.vote3,
                                release_votes:
                                  choice_0 === 1 ?
                                  ((t1) => {
                                    if (t1 > 255n) {
                                      throw new __compactRuntime.CompactError('escrow.compact line 256 char 60: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                    }
                                    return t1;
                                  })(e_0.release_votes + 1n)
                                  :
                                  e_0.release_votes,
                                refund_votes:
                                  choice_0 === 2 ?
                                  ((t1) => {
                                    if (t1 > 255n) {
                                      throw new __compactRuntime.CompactError('escrow.compact line 257 char 58: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                    }
                                    return t1;
                                  })(e_0.refund_votes + 1n)
                                  :
                                  e_0.refund_votes,
                                state: e_0.state,
                                amount: e_0.amount };
            Contract._query(context,
                            partialProofData,
                            [
                             { idx: { cached: false,
                                      pushPath: true,
                                      path: [
                                             { tag: 'value',
                                               value: { value: _descriptor_5.toValue(1n),
                                                        alignment: _descriptor_5.alignment() } }] } },
                             { push: { storage: false,
                                       value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(id_0),
                                                                                    alignment: _descriptor_0.alignment() }).encode() } },
                             { push: { storage: true,
                                       value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(updated_3),
                                                                                    alignment: _descriptor_8.alignment() }).encode() } },
                             { ins: { cached: false, n: 1 } },
                             { ins: { cached: true, n: 1 } }]);
            return [];
          } else {
            if (this._equal_18(e_0.voter2_set, 0n)) {
              const updated_4 = { contributor: e_0.contributor,
                                  sender: e_0.sender,
                                  admin: e_0.admin,
                                  voter1: e_0.voter1,
                                  voter2: v_0,
                                  voter3: e_0.voter3,
                                  voter1_set: e_0.voter1_set,
                                  voter2_set: 1n,
                                  voter3_set: e_0.voter3_set,
                                  vote1: e_0.vote1,
                                  vote2: choice_0,
                                  vote3: e_0.vote3,
                                  release_votes:
                                    choice_0 === 1 ?
                                    ((t1) => {
                                      if (t1 > 255n) {
                                        throw new __compactRuntime.CompactError('escrow.compact line 279 char 60: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                      }
                                      return t1;
                                    })(e_0.release_votes + 1n)
                                    :
                                    e_0.release_votes,
                                  refund_votes:
                                    choice_0 === 2 ?
                                    ((t1) => {
                                      if (t1 > 255n) {
                                        throw new __compactRuntime.CompactError('escrow.compact line 280 char 58: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                      }
                                      return t1;
                                    })(e_0.refund_votes + 1n)
                                    :
                                    e_0.refund_votes,
                                  state: e_0.state,
                                  amount: e_0.amount };
              Contract._query(context,
                              partialProofData,
                              [
                               { idx: { cached: false,
                                        pushPath: true,
                                        path: [
                                               { tag: 'value',
                                                 value: { value: _descriptor_5.toValue(1n),
                                                          alignment: _descriptor_5.alignment() } }] } },
                               { push: { storage: false,
                                         value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(id_0),
                                                                                      alignment: _descriptor_0.alignment() }).encode() } },
                               { push: { storage: true,
                                         value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(updated_4),
                                                                                      alignment: _descriptor_8.alignment() }).encode() } },
                               { ins: { cached: false, n: 1 } },
                               { ins: { cached: true, n: 1 } }]);
              return [];
            } else {
              if (this._equal_19(e_0.voter3_set, 0n)) {
                const updated_5 = { contributor: e_0.contributor,
                                    sender: e_0.sender,
                                    admin: e_0.admin,
                                    voter1: e_0.voter1,
                                    voter2: e_0.voter2,
                                    voter3: v_0,
                                    voter1_set: e_0.voter1_set,
                                    voter2_set: e_0.voter2_set,
                                    voter3_set: 1n,
                                    vote1: e_0.vote1,
                                    vote2: e_0.vote2,
                                    vote3: choice_0,
                                    release_votes:
                                      choice_0 === 1 ?
                                      ((t1) => {
                                        if (t1 > 255n) {
                                          throw new __compactRuntime.CompactError('escrow.compact line 302 char 60: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                        }
                                        return t1;
                                      })(e_0.release_votes + 1n)
                                      :
                                      e_0.release_votes,
                                    refund_votes:
                                      choice_0 === 2 ?
                                      ((t1) => {
                                        if (t1 > 255n) {
                                          throw new __compactRuntime.CompactError('escrow.compact line 303 char 58: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 255');
                                        }
                                        return t1;
                                      })(e_0.refund_votes + 1n)
                                      :
                                      e_0.refund_votes,
                                    state: e_0.state,
                                    amount: e_0.amount };
                Contract._query(context,
                                partialProofData,
                                [
                                 { idx: { cached: false,
                                          pushPath: true,
                                          path: [
                                                 { tag: 'value',
                                                   value: { value: _descriptor_5.toValue(1n),
                                                            alignment: _descriptor_5.alignment() } }] } },
                                 { push: { storage: false,
                                           value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(id_0),
                                                                                        alignment: _descriptor_0.alignment() }).encode() } },
                                 { push: { storage: true,
                                           value: __compactRuntime.StateValue.newCell({ value: _descriptor_8.toValue(updated_5),
                                                                                        alignment: _descriptor_8.alignment() }).encode() } },
                                 { ins: { cached: false, n: 1 } },
                                 { ins: { cached: true, n: 1 } }]);
                return [];
              } else {
                __compactRuntime.assert(false, 'All vote slots used');
                return [];
              }
            }
          }
        }
      }
    }
  }
  _dispute_0(context, partialProofData, id_0, admin_0) {
    const e_0 = _descriptor_8.fromValue(Contract._query(context,
                                                        partialProofData,
                                                        [
                                                         { dup: { n: 0 } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_5.toValue(1n),
                                                                                    alignment: _descriptor_5.alignment() } }] } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_0.toValue(id_0),
                                                                                    alignment: _descriptor_0.alignment() } }] } },
                                                         { popeq: { cached: false,
                                                                    result: undefined } }]).value);
    __compactRuntime.assert(e_0.state === 0, 'Escrow not active');
    __compactRuntime.assert(this._equal_20(admin_0, e_0.admin),
                            'Only admin can dispute');
    if (e_0.release_votes >= 2n) {
      this._release_0(context, partialProofData, id_0, e_0.admin); return [];
    } else {
      if (e_0.refund_votes >= 2n) {
        this._refund_0(context, partialProofData, id_0, e_0.admin); return [];
      } else {
        __compactRuntime.assert(false, 'No majority to resolve dispute');
        return [];
      }
    }
  }
  _equal_0(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_1(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_2(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_3(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_4(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_5(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_6(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_7(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_8(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_9(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_10(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_11(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_12(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_13(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_14(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_15(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_16(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  _equal_17(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_18(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_19(x0, y0) {
    if (x0 !== y0) { return false; }
    return true;
  }
  _equal_20(x0, y0) {
    {
      let x1 = x0.bytes;
      let y1 = y0.bytes;
      if (!x1.every((x, i) => y1[i] === x)) { return false; }
    }
    return true;
  }
  static _query(context, partialProofData, prog) {
    var res;
    try {
      res = context.transactionContext.query(prog, __compactRuntime.CostModel.dummyCostModel());
    } catch (err) {
      throw new __compactRuntime.CompactError(err.toString());
    }
    context.transactionContext = res.context;
    var reads = res.events.filter((e) => e.tag === 'read');
    var i = 0;
    partialProofData.publicTranscript = partialProofData.publicTranscript.concat(prog.map((op) => {
      if(typeof(op) === 'object' && 'popeq' in op) {
        return { popeq: {
          ...op.popeq,
          result: reads[i++].content,
        } };
      } else {
        return op;
      }
    }));
    if(res.events.length == 1 && res.events[0].tag === 'read') {
      return res.events[0].content;
    } else {
      return res.events;
    }
  }
}
function ledger(state) {
  const context = {
    originalState: state,
    transactionContext: new __compactRuntime.QueryContext(state, __compactRuntime.dummyContractAddress())
  };
  const partialProofData = {
    input: { value: [], alignment: [] },
    output: undefined,
    publicTranscript: [],
    privateTranscriptOutputs: []
  };
  return {
    get last_escrow_id() {
      return _descriptor_0.fromValue(Contract._query(context,
                                                     partialProofData,
                                                     [
                                                      { dup: { n: 0 } },
                                                      { idx: { cached: false,
                                                               pushPath: false,
                                                               path: [
                                                                      { tag: 'value',
                                                                        value: { value: _descriptor_5.toValue(0n),
                                                                                 alignment: _descriptor_5.alignment() } }] } },
                                                      { popeq: { cached: false,
                                                                 result: undefined } }]).value);
    },
    escrows: {
      isEmpty(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isEmpty: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_12.fromValue(Contract._query(context,
                                                        partialProofData,
                                                        [
                                                         { dup: { n: 0 } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_5.toValue(1n),
                                                                                    alignment: _descriptor_5.alignment() } }] } },
                                                         'size',
                                                         { push: { storage: false,
                                                                   value: __compactRuntime.StateValue.newCell({ value: _descriptor_9.toValue(0n),
                                                                                                                alignment: _descriptor_9.alignment() }).encode() } },
                                                         'eq',
                                                         { popeq: { cached: true,
                                                                    result: undefined } }]).value);
      },
      size(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`size: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_9.fromValue(Contract._query(context,
                                                       partialProofData,
                                                       [
                                                        { dup: { n: 0 } },
                                                        { idx: { cached: false,
                                                                 pushPath: false,
                                                                 path: [
                                                                        { tag: 'value',
                                                                          value: { value: _descriptor_5.toValue(1n),
                                                                                   alignment: _descriptor_5.alignment() } }] } },
                                                        'size',
                                                        { popeq: { cached: true,
                                                                   result: undefined } }]).value);
      },
      member(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`member: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(typeof(key_0) === 'bigint' && key_0 >= 0n && key_0 <= 4294967295n)) {
          __compactRuntime.type_error('member',
                                      'argument 1',
                                      'escrow.compact line 27 char 1',
                                      'Uint<0..4294967295>',
                                      key_0)
        }
        return _descriptor_12.fromValue(Contract._query(context,
                                                        partialProofData,
                                                        [
                                                         { dup: { n: 0 } },
                                                         { idx: { cached: false,
                                                                  pushPath: false,
                                                                  path: [
                                                                         { tag: 'value',
                                                                           value: { value: _descriptor_5.toValue(1n),
                                                                                    alignment: _descriptor_5.alignment() } }] } },
                                                         { push: { storage: false,
                                                                   value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(key_0),
                                                                                                                alignment: _descriptor_0.alignment() }).encode() } },
                                                         'member',
                                                         { popeq: { cached: true,
                                                                    result: undefined } }]).value);
      },
      lookup(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`lookup: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(typeof(key_0) === 'bigint' && key_0 >= 0n && key_0 <= 4294967295n)) {
          __compactRuntime.type_error('lookup',
                                      'argument 1',
                                      'escrow.compact line 27 char 1',
                                      'Uint<0..4294967295>',
                                      key_0)
        }
        return _descriptor_8.fromValue(Contract._query(context,
                                                       partialProofData,
                                                       [
                                                        { dup: { n: 0 } },
                                                        { idx: { cached: false,
                                                                 pushPath: false,
                                                                 path: [
                                                                        { tag: 'value',
                                                                          value: { value: _descriptor_5.toValue(1n),
                                                                                   alignment: _descriptor_5.alignment() } }] } },
                                                        { idx: { cached: false,
                                                                 pushPath: false,
                                                                 path: [
                                                                        { tag: 'value',
                                                                          value: { value: _descriptor_0.toValue(key_0),
                                                                                   alignment: _descriptor_0.alignment() } }] } },
                                                        { popeq: { cached: false,
                                                                   result: undefined } }]).value);
      },
      [Symbol.iterator](...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`iter: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1];
        return self_0.asMap().keys().map(  (key) => {    const value = self_0.asMap().get(key).asCell();    return [      _descriptor_0.fromValue(key.value),      _descriptor_8.fromValue(value.value)    ];  })[Symbol.iterator]();
      }
    },
    get treasury() {
      return _descriptor_10.fromValue(Contract._query(context,
                                                      partialProofData,
                                                      [
                                                       { dup: { n: 0 } },
                                                       { idx: { cached: false,
                                                                pushPath: false,
                                                                path: [
                                                                       { tag: 'value',
                                                                         value: { value: _descriptor_5.toValue(2n),
                                                                                  alignment: _descriptor_5.alignment() } }] } },
                                                       { popeq: { cached: false,
                                                                  result: undefined } }]).value);
    }
  };
}
const _emptyContext = {
  originalState: new __compactRuntime.ContractState(),
  transactionContext: new __compactRuntime.QueryContext(new __compactRuntime.ContractState().data, __compactRuntime.dummyContractAddress())
};
const _dummyContract = new Contract({ });
const pureCircuits = {};
const contractReferenceLocations = { tag: 'publicLedgerArray', indices: { } };
exports.Contract = Contract;
exports.ledger = ledger;
exports.pureCircuits = pureCircuits;
exports.contractReferenceLocations = contractReferenceLocations;
//# sourceMappingURL=index.cjs.map
