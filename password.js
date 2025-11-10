export default function validatePassword(password) {
    if (!password) return false;

    if (password.length < 8) return false;

    const hasNumber = /\d/.test(password);
    if (!hasNumber) return false;

    return true;
}
