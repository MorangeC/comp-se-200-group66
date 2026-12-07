import { expect } from 'chai';
import clamp from '../src/clamp.js';

// Oracle: JSDoc of src/clamp.js ("clamps number within inclusive lower and upper bounds")

describe('clamp - PLAN-DESIGNED tests (part 1), behaviour documented in JSDoc', () => {
  it('JSDoc example 1: below lower bound returns lower', () => {
    expect(clamp(-10, -5, 5)).to.equal(-5);
  });
  it('JSDoc example 2: above upper bound returns upper', () => {
    expect(clamp(10, -5, 5)).to.equal(5);
  });
  it('Test 5 (edge): lower equals upper returns that value', () => {
    expect(clamp(4, 3, 3)).to.equal(3);
  });
  it('Test 6 (positive): number inside the bounds is returned unchanged', () => {
    expect(clamp(4, 3, 5)).to.equal(4);
  });
  it('Test 7 (positive): number above upper returns upper', () => {
    expect(clamp(6, 3, 5)).to.equal(5);
  });
  it('Test 6b (positive): number below lower returns lower', () => {
    expect(clamp(2, 3, 5)).to.equal(3);
  });
  it('Test 7b (edge): number equal to lower bound is returned', () => {
    expect(clamp(3, 3, 5)).to.equal(3);
  });
  it('Test 8 (edge): number equal to upper bound is returned', () => {
    expect(clamp(5, 3, 5)).to.equal(5);
  });
});

describe('clamp - PLAN-DESIGNED tests (part 1), assumptions NOT supported by JSDoc', () => {
  // Plan expected a TypeError; the JSDoc does not say so and the code coerces with unary +.
  it('Plan test 1: null number does not throw', () => {
    expect(() => clamp(null, 3, 5)).to.not.throw();
  });
  it('Plan test 2: null lower bound does not throw', () => {
    expect(() => clamp(3, null, 5)).to.not.throw();
  });
  it('Plan test 3: null upper bound does not throw', () => {
    expect(() => clamp(3, 5, null)).to.not.throw();
  });
  it('Plan test 4: lower > upper does not throw', () => {
    expect(() => clamp(4, 5, 3)).to.not.throw();
  });
});

describe('clamp - additional exploratory tests (null bound coerced to 0)', () => {
  // Not specified by JSDoc. Assumes null is coerced to 0 by the unary +, as the code does.
  it('null lower bound behaves like 0: clamp(3, null, 5) should return 3', () => {
    expect(clamp(3, null, 5)).to.equal(3);
  });
});
