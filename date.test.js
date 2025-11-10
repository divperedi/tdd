import formatDate from "./date.js";

describe("Date Formatter", () => {
    test("null or undefined", () => {
        expect(formatDate(null)).toBe("");
        expect(formatDate(undefined)).toBe("");
    });

    test("formats date", () => {
        const date = new Date("2025-11-06");
        expect(formatDate(date)).toBe("11/06/2025");
    });

    test("triangulation", () => {
        const date = new Date("2023-01-15");
        expect(formatDate(date)).toBe("01/15/2023");
    });
});
