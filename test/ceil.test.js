import { expect } from 'chai';
import ceil from '../src/ceil.js';

// Oracle: JSDoc of src/ceil.js (rounds up to the given precision)
// ceil depends on .internal/createRound, which is assumed to work.

describe('ceil - unit tests (oracle: JSDoc examples)', () => {
  it('JSDoc example 1: ceil(4.006) = 5', () => {
    expect(ceil(4.006)).to.equal(5);
  });
  it('JSDoc example 2: ceil(6.004, 2) = 6.01', () => {
    expect(ceil(6.004, 2)).to.equal(6.01);
  });
  it('JSDoc example 3: ceil(6040, -2) = 6100', () => {
    expect(ceil(6040, -2)).to.equal(6100);
  });
});

describe('ceil - rounding up to two decimals (prices, scenarios S2 and S3)', () => {
  it('a price already at two decimals is unchanged', () => {
    expect(ceil(12.34, 2)).to.equal(12.34);
  });
  it('a third decimal rounds UP, not to the nearest', () => {
    expect(ceil(2.301, 2)).to.equal(2.31);
  });
  it('an integer stays the same', () => {
    expect(ceil(4, 2)).to.equal(4);
  });
  it('negative numbers round towards zero (ceil)', () => {
    expect(ceil(-4.006, 2)).to.equal(-4);
  });
  it('default precision is 0', () => {
    expect(ceil(2.1)).to.equal(3);
  });
});

describe('ceil - exploratory (floating-point sums of prices)', () => {
  // The decimal result of 0.1 + 0.2 is 0.3, so rounding it up to 2 decimals should give 0.3.
  // The float 0.1 + 0.2 is 0.30000000000000004, which may be rounded up to 0.31.
  it('ceil(0.1 + 0.2, 2): float sum 0.30000000000000004 is rounded up to 0.31 (risk: one cent too much)', () => {
    expect(ceil(0.1 + 0.2, 2)).to.equal(0.3);
  });
});
