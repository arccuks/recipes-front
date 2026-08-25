/**
 * Copy the API layer shows the user. Kept out of the clients so they stay free of
 * UI concerns, and so there is one place to translate from.
 */
export const ApiMessages = {
    created: "Ieraksts izveidots",
    updated: "Ieraksts labots",
    removed: "Ieraksts dzēsts",
    expired: "Sesija beigusies. Lūdzu piesakieties vēlreiz.",
    unexpected: "Notika neparedzēta kļūda!",
    /** Last resort when a failed response carries no readable message. */
    status: (status: number) => `Kļūda ${status}`,
} as const;
