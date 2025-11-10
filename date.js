export default function formatDate(input) {
    if (!input) return "";

    const date = new Date(input);
    if (isNaN(date)) return "";

    let month = date.getMonth() + 1;
    let day = date.getDate();
    let year = date.getFullYear();

    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;

    return `${month}/${day}/${year}`;
}
