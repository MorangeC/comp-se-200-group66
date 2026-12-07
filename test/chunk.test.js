import { expect } from 'chai';
import chunk from '../src/chunk.js';

// Oracle: JSDoc of src/chunk.js
// Note: chunk uses slice and toInteger from src (not .internal), so these are low-level integration tests.

describe('chunk - unit tests (oracle: JSDoc examples)', () => {
  it('JSDoc example 1: splits into groups of 2', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2)).to.deep.equal([['a', 'b'], ['c', 'd']]);
  });
  it('JSDoc example 2: final chunk contains the remaining elements', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 3)).to.deep.equal([['a', 'b', 'c'], ['d']]);
  });
  it('JSDoc default size=1: one element per chunk', () => {
    expect(chunk([1, 2, 3])).to.deep.equal([[1], [2], [3]]);
  });
});

describe('chunk - boundaries', () => {
  it('size larger than the array returns a single chunk', () => {
    expect(chunk([1, 2], 5)).to.deep.equal([[1, 2]]);
  });
  it('size equal to the array length returns a single chunk', () => {
    expect(chunk([1, 2], 2)).to.deep.equal([[1, 2]]);
  });
  it('empty array returns an empty array', () => {
    expect(chunk([], 2)).to.deep.equal([]);
  });
  it('does not modify the input array', () => {
    const input = [1, 2, 3, 4];
    chunk(input, 2);
    expect(input).to.deep.equal([1, 2, 3, 4]);
  });
});

describe('chunk - behaviour not specified by JSDoc (expected from the code guards)', () => {
  it('null array returns an empty array', () => {
    expect(chunk(null, 2)).to.deep.equal([]);
  });
  it('size 0 returns an empty array', () => {
    expect(chunk([1, 2, 3], 0)).to.deep.equal([]);
  });
  it('negative size returns an empty array', () => {
    expect(chunk([1, 2, 3], -2)).to.deep.equal([]);
  });
});
