import validatePassword from "./password.js";

describe("Simple password validator", () => {
    test("false when password is less than 8", () => {
        expect(validatePassword("abc123")).toBe(false);
    });

    test("false when password has no number", () => {
        expect(validatePassword("abcdefgh")).toBe(false);
    });

    test("true if password is 8+ and has number", () => {
        expect(validatePassword("abc12345")).toBe(true);
    });
});
