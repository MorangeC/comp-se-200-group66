
import { describe, it } from 'mocha';
import assert from 'node:assert/strict';
import filter from '../src/filter.js';

describe('filter - unit tests', () => {

    // Test 1: Positive test case
    it('Test 1: should return only elements that satisfy the predicate', () => {
        const users = [
            { user: 'barney', active: true },
            { user: 'fred', active: false }
        ];

        const result = filter(users, ({ active }) => active);

        assert.deepStrictEqual(result, [
            { user: 'barney', active: true }
        ]);
    });

    // Test 2: Edge case
    it('Test 2: should return an empty array when input array is empty', () => {
        const array = [];

        const result = filter(array, ({ active }) => active);

        assert.deepStrictEqual(result, []);
    });

    // Test 3: Negative test case
    it('Test 3: should return an empty array when no elements satisfy the predicate', () => {
        const array = [1, 2, 3];

        const result = filter(array, n => n > 5);

        assert.deepStrictEqual(result, []);
    });

    // Test 4: Negative test case
    it('Test 4: should throw a TypeError when predicate is null', () => {
        const array = [1, 2, 3];

        assert.throws(
            () => filter(array, null),
            TypeError
        );
    });

    // Test 5: Negative test case
    it('Test 5: should throw a TypeError when input is a number', () => {
        const array = 2;

        assert.throws(
            () => filter(array, n => n > 5),
            TypeError
        );
    });

});
