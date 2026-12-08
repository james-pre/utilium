// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 James Prevett

/**
 * A map that removes its least recently used entries once their total size is over `maxSize`.
 * `get` and `set` make an entry the most recently used.
 * @internal
 */
export default class LRU<K, V> extends Map<K, V> {
	#totalSize = 0;

	public constructor(
		protected _maxSize: number,
		protected readonly sizeOf: (value: V) => number
	) {
		super();
	}

	/** The total size of the entries */
	public get totalSize(): number {
		return this.#totalSize;
	}

	public get maxSize(): number {
		return this._maxSize;
	}

	/** Changing the maximum size evicts entries until the total size is at most the new maximum */
	public set maxSize(value: number) {
		this._maxSize = value;
		this.evict();
	}

	public get(key: K): V | undefined {
		if (!super.has(key)) return;
		const value = super.get(key)!;
		super.delete(key);
		super.set(key, value);
		return value;
	}

	/** Gets an entry without making it the most recently used */
	public peek(key: K): V | undefined {
		return super.get(key);
	}

	/** Adds or replaces an entry, then evicts older entries. A value larger than `maxSize` is not kept. */
	public set(key: K, value: V): this {
		this.delete(key);
		const size = this.sizeOf(value);
		if (size > this._maxSize) return this;
		super.set(key, value);
		this.#totalSize += size;
		this.evict();
		return this;
	}

	public delete(key: K): boolean {
		if (!super.has(key)) return false;
		this.#totalSize -= this.sizeOf(super.get(key)!);
		return super.delete(key);
	}

	public clear(): void {
		this.#totalSize = 0;
		super.clear();
	}

	/** Removes the least recently used entries until the total size is at most `maxSize` */
	public evict(): void {
		for (const key of super.keys()) {
			if (this.#totalSize <= this._maxSize) return;
			this.delete(key);
		}
	}
}
