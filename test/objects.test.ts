import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deepAssign, deepClone, isPlainObject } from 'utilium/objects';

class Box {
	readonly value: number;

	constructor(value: number) {
		this.value = value;
	}
}

test('isPlainObject', () => {
	assert.equal(isPlainObject({}), true);
	assert.equal(isPlainObject(Object.create(null)), true);
	assert.equal(isPlainObject([]), false);
	assert.equal(isPlainObject(new Box(1)), false);
	assert.equal(isPlainObject(null), false);
});

test('deepAssign replaces instances', () => {
	const to = { nested: { box: new Box(1), keep: true }, primitive: 'x' as unknown };
	const box = new Box(2);
	deepAssign(to, { nested: { box }, primitive: new Box(3) });
	assert.equal(to.nested.box, box);
	assert.equal(to.nested.keep, true);
	assert.deepEqual(to.primitive, new Box(3));

	deepAssign(to, { nested: { box: 'y' } });
	assert.equal(to.nested.box, 'y');
});

test('deepAssign still rejects a primitive over a plain object', () => {
	assert.throws(() => deepAssign({ nested: {} }, { nested: 1 }), TypeError);
});

test('deepClone', () => {
	const box = new Box(1);
	const original = { list: [{ box }], nested: { value: 1 } };
	const copy = deepClone(original);
	assert.deepEqual(copy, original);
	assert.notEqual(copy.nested, original.nested);
	assert.notEqual(copy.list[0], original.list[0]);
	assert.equal(copy.list[0].box, box);
});
