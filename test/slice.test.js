import { expect } from 'chai';
import slice from '../src/slice.js';

// Exploratory test, outside the 10 files selected in the test plan.
// Added because chunk's failing tests pointed to slice as a second root cause.
// Oracle: JSDoc of src/slice.js ("ensure dense arrays are returned")

describe('slice - exploratory tests (root cause found through chunk)', () => {
  it('JSDoc example: slice([1, 2, 3, 4], 2) returns [3, 4]', () => {
    expect(slice([1, 2, 3, 4], 2)).to.deep.equal([3, 4]);
  });
  it('end beyond the array length does not pad the result with undefined', () => {
    expect(slice([1, 2], 0, 5)).to.deep.equal([1, 2]);
  });
});
