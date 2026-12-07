import { expect } from 'chai';
import clamp from '../src/clamp.js';

describe('clamp - AI-GENERATED (Copilot)', () => {
  describe('typical cases', () => {
    it('returns the lower bound when the number is below the range', () => {
      expect(clamp(-10, -5, 5)).to.equal(-5);
    });

    it('returns the upper bound when the number is above the range', () => {
      expect(clamp(10, -5, 5)).to.equal(5);
    });

    it('returns the number when it is within the range', () => {
      expect(clamp(0, -5, 5)).to.equal(0);
    });
  });

  describe('boundary values', () => {
    it('returns the lower bound when the number equals the lower bound', () => {
      expect(clamp(-5, -5, 5)).to.equal(-5);
    });

    it('returns the upper bound when the number equals the upper bound', () => {
      expect(clamp(5, -5, 5)).to.equal(5);
    });

    it('works with zero as both bounds', () => {
      expect(clamp(10, 0, 0)).to.equal(0);
      expect(clamp(-10, 0, 0)).to.equal(0);
    });
  });

  describe('type coercion', () => {
    it('coerces string inputs to numbers', () => {
      expect(clamp('3', '-5', '5')).to.equal(3);
    });

    it('coerces numeric strings outside the range', () => {
      expect(clamp('10', '-5', '5')).to.equal(5);
    });
  });

  describe('invalid inputs', () => {
    it('returns NaN when the number is NaN', () => {
      expect(clamp(NaN, -5, 5)).to.be.NaN;
    });

    it('defaults the lower bound to 0 when lower is NaN', () => {
      expect(clamp(5, NaN, 10)).to.equal(5);
    });

    it('defaults the upper bound to 0 when upper is NaN', () => {
      expect(clamp(-5, -10, NaN)).to.equal(-5);
    });

    it('defaults both bounds to 0 when both are NaN', () => {
      expect(clamp(10, NaN, NaN)).to.equal(0);
    });

    it('handles non-numeric strings by converting them to NaN', () => {
      expect(clamp('abc', -5, 5)).to.be.NaN;
    });
  });
});