import stringCalculator from "./string.js";

describe("Simple string calculator", () => {
    test("0 if empty string", () => {
        expect(stringCalculator("")).toBe(0);
    });

    test("single number input", () => {
        expect(stringCalculator("5")).toBe(5);
    });

    test("sum of two numbers", () => {
        expect(stringCalculator("1,2")).toBe(3);
    });
});
