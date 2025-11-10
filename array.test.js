import uniqueArray from "./array.js";

describe("Array uniquer", () => {
    test("original array if there are no duplicates", () => {
        const input = [1, 2, 3];
        expect(uniqueArray(input)).toEqual([1, 2, 3]);
    });

    test("removes duplicate", () => {
        const input = [1, 1, 2, 3, 2];
        expect(uniqueArray(input)).toEqual([1, 2, 3]);
    });

    test("multiple duplicates", () => {
        const input = [5, 5, 5];
        expect(uniqueArray(input)).toEqual([5]);
    });
});
