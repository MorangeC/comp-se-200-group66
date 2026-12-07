import { expect } from 'chai';
import defaultTo from '../src/defaultTo.js';

// Oracle: JSDoc of src/defaultTo.js
// ("defaultValue is returned if value is NaN, null, or undefined")

describe('defaultTo - unit tests (oracle: JSDoc)', () => {
  it('JSDoc example 1: a valid value is kept', () => {
    expect(defaultTo(1, 10)).to.equal(1);
  });
  it('JSDoc example 2: undefined is replaced by the default', () => {
    expect(defaultTo(undefined, 10)).to.equal(10);
  });
  it('null is replaced by the default', () => {
    expect(defaultTo(null, 10)).to.equal(10);
  });
  it('NaN is replaced by the default (documented)', () => {
    expect(defaultTo(NaN, 10)).to.equal(10);
  });
});

describe('defaultTo - falsy values that are not null/undefined/NaN', () => {
  it('0 is kept', () => {
    expect(defaultTo(0, 10)).to.equal(0);
  });
  it('empty string is kept', () => {
    expect(defaultTo('', 'default')).to.equal('');
  });
  it('false is kept', () => {
    expect(defaultTo(false, true)).to.equal(false);
  });
  it('a valid string is kept', () => {
    expect(defaultTo('Bio', '')).to.equal('Bio');
  });
});

describe('defaultTo - default value edge cases', () => {
  it('returns undefined when the default itself is undefined', () => {
    expect(defaultTo(undefined, undefined)).to.equal(undefined);
  });
  it('returns the default object by reference', () => {
    const fallback = { category: '' };
    expect(defaultTo(null, fallback)).to.equal(fallback);
  });
});
