import { expect } from 'chai';
import chunk from '../src/chunk.js';

describe('chunk - unit tests (oracle: JSDoc)', () => {
  it('splits an array into groups of the given size', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2)).to.deep.equal([['a', 'b'], ['c', 'd']]);
  });
});
