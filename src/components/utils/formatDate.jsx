export default function formatDate(date) {
    if (!date) return "";

    const [year, month] = date.split("-");

    const monthName = new Date(
        Number(year),
        Number(month) - 1).toLocaleString("en-US", {
            month: "long"
        });

    return `${monthName} ${year}`
}