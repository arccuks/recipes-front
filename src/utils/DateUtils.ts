export type DisplayDateInput = Date | string | number | null | undefined;

export const displayDate = (
    value: DisplayDateInput,
    {
        timeZone = "Europe/Riga",
        locale = "lv-LV",
    }: { timeZone?: string; locale?: string } = {}
): string => {
    if (value == null) return "";

    const d =
        typeof value === "string" || typeof value === "number"
            ? new Date(value)
            : value;
    if (Number.isNaN(d.getTime())) return "";

    // Ensures consistent 2‑digit parts & 24h clock
    const formatted = new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone,
    }).format(d);

    // lv-LV usually returns "dd.mm.yyyy hh:mm:ss" already; strip comma just in case.
    return formatted.replace(",", "");
};
