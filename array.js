export default function uniqueArray(arr) {
    if (!arr || arr.length === 0) return [];

    // no duplicate
    return [...new Set(arr)];
}
