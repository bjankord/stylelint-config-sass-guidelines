import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';

import stylelint from 'stylelint';

import config from '../index.js';

describe('flags warnings with selector-list-comma-newline-after lint', () => {
	const invalidScss = (
`a, b {
  color: #fff;
}

a
, b {
  color: #000;
}
`);

	let result;

	beforeEach(async () => {
		result = await stylelint.lint({
			code: invalidScss,
			config,
		});
	});

	it('did error', () => {
		assert.equal(result.errored, true);
	});

	it('flags warnings', () => {
		assert.equal(result.results[0].warnings.length, 2);
	});

	it('correct warning text', () => {
		assert.deepEqual(
			result.results[0].warnings.map((w) => w.text),
			[
				'Expected newline after "," (@stylistic/scss/selector-list-comma-newline-after)',
        'Expected newline after "," (@stylistic/scss/selector-list-comma-newline-after)'
			],
		);
	});

	it('correct rule flagged', () => {
		assert.deepEqual(
			result.results[0].warnings.map((w) => w.rule),
			[
				'@stylistic/scss/selector-list-comma-newline-after',
				'@stylistic/scss/selector-list-comma-newline-after'
			],
		);
	});
});

describe('does not flag warnings with valid selector-list-comma-newline-after', () => {
	const validScss = (
`a,
b {
  color: #fff;
}

`);

	let result;

	beforeEach(async () => {
		result = await stylelint.lint({
			code: validScss,
			config,
		});
	});

	it('did not error', () => {
		assert.equal(result.errored, false);
	});

	it('does not flag warnings', () => {
		assert.equal(result.results[0].warnings.length, 0);
	});
});
