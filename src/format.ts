// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 James Prevett

/** Lengths are in milliseconds */
const rangeUnits = [
	['day', 24 * 3600_000],
	['hour', 3600_000],
	['minute', 60_000],
] as const;

/** Describes how far `date` is from `relativeTo`, e.g. `3 hours ago` or `in 2 days`. */
export function relativeToDate(date: Date | number, relativeTo: Date | number = Date.now()): string {
	const offset = Number(date) - Number(relativeTo);
	const distance = Math.abs(offset);

	const [unit, length] = rangeUnits.find(([, length]) => distance >= length) ?? rangeUnits.at(-1)!;
	const count = Math.round(distance / length);
	const text = `${count} ${unit}${count == 1 ? '' : 's'}`;

	return offset >= 0 ? `in ${text}` : `${text} ago`;
}

/** Lengths are in milliseconds */
const spanUnits = [...rangeUnits, ['second', 1000]] as const;

/**
 * Describes a length of time using its largest units, e.g. `1 hour 5 minutes`.
 * @param milliseconds The length of time
 * @param precision How many units to use at most
 */
export function timeSpan(milliseconds: number, precision: number = 2): string {
	const distance = Math.abs(milliseconds);

	const largest = Math.max(
		spanUnits.findIndex(([, length]) => distance >= length),
		0
	);
	const smallest = Math.min(largest + precision - 1, spanUnits.length - 1);

	let rest = Math.round(distance / spanUnits[smallest][1]) * spanUnits[smallest][1];
	const parts: string[] = [];

	for (const [unit, length] of spanUnits.slice(largest, smallest + 1)) {
		const count = Math.floor(rest / length);
		rest -= count * length;
		if (count) parts.push(`${count} ${unit}${count == 1 ? '' : 's'}`);
	}

	return parts.join(' ') || '0 seconds';
}

export function dateRange(date: Date): string {
	return `${date.toLocaleString()} (${relativeToDate(date)})`;
}

/** @deprecated Use `toLocaleString` on a `ByteSize` from `@james-pre/byte-size` */
export function bytes(bytes: bigint | number): string {
	if (typeof bytes == 'number') {
		bytes = BigInt(bytes);
	}

	const units = ['B', 'KB', 'MB', 'GB', 'TB'];

	const i = bytes == 0n ? 0 : Math.floor((bytes.toString(10).length - 1) / 3);
	const value = bytes == 0n ? 0 : Number(bytes) / Math.pow(1000, i);

	return `${Number.isInteger(value) ? value : value.toFixed(2)} ${units[i]}`;
}

export function ms(time: number): string {
	return time > 5000 ? (time / 1000).toFixed(2) + 's' : time + 'ms';
}

/** Formats a short duration into colon-separated values */
export function duration(seconds: number): string {
	if (!Number.isFinite(seconds)) return '--:--';

	seconds = Math.floor(seconds);
	let minutes = Math.floor(seconds / 60);
	seconds %= 60;
	const hours = Math.floor(minutes / 60);
	minutes %= 60;
	const secondsStr = ':' + seconds.toString().padStart(2, '0');
	return hours ? `${hours}:${minutes.toString().padStart(2, '0')}${secondsStr}` : minutes + secondsStr;
}
