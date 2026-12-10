// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2025 James Prevett
export function randomFloat(min = 0, max = 1): number {
	return Math.random() * (max - min) + min;
}

export function randomHex(length = 1): string {
	let s = '';
	for (let i = 0; i < length; i++) {
		s += Math.floor(Math.random() * 16).toString(16);
	}
	return s;
}

export function randomBoolean(): boolean {
	return !!Math.round(Math.random());
}

export function randomBinaryString(length = 1): string {
	let b = '';
	for (let i = 0; i < length; i++) {
		b += Math.round(Math.random());
	}
	return b;
}

export function randomInt(min = 0, max = 1): number {
	return Math.round(Math.random() * (max - min) + min);
}

const uint64Limit = 1n << 64n;

/**
 * Gets a uniformly distributed random uint64 between `min` and `max`, inclusive.
 */
export function randomUint64(min = 0n, max = uint64Limit - 1n): bigint {
	if (min < 0n || max >= uint64Limit || min > max) throw new RangeError(`Invalid uint64 range: [${min}, ${max}]`);

	const range = max - min + 1n;
	const threshold = uint64Limit - (uint64Limit % range);
	const buffer = new BigUint64Array(1);

	for (let i = 0; i < 1000; i++) {
		crypto.getRandomValues(buffer);
		if (buffer[0] < threshold) return min + (buffer[0] % range);
	}

	throw new Error('Failed to generate random uint64 after 1000 attempts');
}

/**
 * Gets a random int, r, with the probability P(r) = (base)**r
 * For example, with a probability of 1/2: P(1) = 1/2, P(2) = 1/4, etc.
 * @param probability the probability
 */
export function getRandomIntWithRecursiveProbability(probability = 0.5): number {
	return -Math.floor(Math.log(Math.random()) / Math.log(1 / probability));
}
