export default function calculateTotal(items) {
    if (!items || items.length === 0) return 0;

    let total = 0;

    for (const item of items) {
        total += item.price * item.quantity;
    }

    return total;
}
