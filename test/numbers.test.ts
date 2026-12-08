import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseBytes } from 'utilium/numbers';

test('parseBytes', () => {
	assert.equal(parseBytes('12'), 12n);
	assert.equal(parseBytes('1 GiB'), 1073741824n);
	assert.equal(parseBytes('4gb'), 4n * 1024n ** 3n);
	assert.equal(parseBytes(' 3 EiB '), 3n * 1024n ** 6n);
	assert.equal(parseBytes('99.4kb'), 101785n);
	assert.equal(parseBytes('1.5 MiB'), 1572864n);
	assert.equal(parseBytes('0.5k'), 512n);
	assert.equal(parseBytes('1.0001'), 1n);
	assert.equal(parseBytes('5 XB'), null);
	assert.equal(parseBytes('-1'), null);
	assert.equal(parseBytes('.5k'), null);
	assert.equal(parseBytes(''), null);
});
