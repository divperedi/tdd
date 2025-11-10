import calculateTotal from "./shopping.js";

describe("Shopping cart totaler", () => {
    test("0 for empty array", () => {
        expect(calculateTotal([])).toBe(0);
    });

    test("sums single item", () => {
        const items = [{ price: 10, quantity: 1 }];
        expect(calculateTotal(items)).toBe(10);
    });

    test("sums multiple items", () => {
        const items = [
            { price: 5, quantity: 2 },
            { price: 10, quantity: 1 },
        ];
        expect(calculateTotal(items)).toBe(20);
    });
});
