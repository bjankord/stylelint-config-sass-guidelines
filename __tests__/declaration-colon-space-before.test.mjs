import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';

import stylelint from 'stylelint';

import config from '../index.js';

describe('flags warnings with declaration-colon-space-before lint', () => {
	const invalidScss = (
`.test-selector {
  color : #fff;
}

.test-selector {
  color :#fff;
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
		assert.equal(result.results[0].warnings.length, 3);
	});

	it('correct warning text', () => {
		assert.deepEqual(
			result.results[0].warnings.map((w) => w.text),
			[
				'Unexpected whitespace before ":" (@stylistic/scss/declaration-colon-space-before)',
				'Unexpected whitespace before ":" (@stylistic/scss/declaration-colon-space-before)',
				'Expected single space after ":" with a single-line declaration (@stylistic/scss/declaration-colon-space-after)'
			],
		);
	});

	it('correct rule flagged', () => {
		assert.deepEqual(
			result.results[0].warnings.map((w) => w.rule),
			[
				'@stylistic/scss/declaration-colon-space-before',
				'@stylistic/scss/declaration-colon-space-before',
				'@stylistic/scss/declaration-colon-space-after'
			],
		);
	});
});

describe('does not flag warnings with valid declaration-colon-space-before', () => {
	const validScss = (
`.test-selector { color: #fff; }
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