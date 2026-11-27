/**
 * A Canton party id as Canton 2.x allocates it: `<hint>::<namespace fingerprint>`, the fingerprint being a
 * sha-256 multihash ("1220" + 64 hex). This is the "address" used for Canton: whitelist it, pass it as
 * `senderAddress`, or use it as a destination.
 */
const CANTON_PARTY_ID = /^[A-Za-z0-9_-][A-Za-z0-9:_-]{0,184}::1220[0-9a-fA-F]{64}$/;

export const isCantonPartyId = (address: string | null | undefined): boolean => !!address && CANTON_PARTY_ID.test(address);
