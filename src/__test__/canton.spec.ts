import { isCantonPartyId } from '../utils/canton';

describe('isCantonPartyId', () => {
    const fingerprint = '1220' + 'a'.repeat(64);

    it('accepts <hint>::1220<64 hex>', () => {
        expect(isCantonPartyId(`my-wallet::${fingerprint}`)).toBe(true);
        expect(isCantonPartyId(`cngn-biz-299e1031-e44d::${fingerprint}`)).toBe(true);
    });

    it('rejects anything else', () => {
        expect(isCantonPartyId('0x3d8e27756d784274C3C4CfeBCdFb2C096eE3cD0b')).toBe(false);
        expect(isCantonPartyId('my-wallet')).toBe(false);
        expect(isCantonPartyId(`my-wallet::${'1220' + 'a'.repeat(10)}`)).toBe(false);
        expect(isCantonPartyId('')).toBe(false);
        expect(isCantonPartyId(undefined)).toBe(false);
    });
});
