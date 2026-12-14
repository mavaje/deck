
export type Range = number | [number, number?];

export function exactly(n: number): Range {
    return n;
}

export function at_least(n: number): Range {
    return [n, Infinity];
}

export function at_most(n: number): Range {
    return [0, n];
}

export function range_min(range: Range): number {
    return (Array.isArray(range)
        ? range[0]
        : range) ?? 0;
}

export function range_max(range: Range): number {
    return (Array.isArray(range)
        ? range[1]
        : range) ?? Infinity;
}
