import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
import { TOKEN_KEY } from "../constants/Keys";

let refreshInProgress: Promise<string | null> | null = null;

export const ensureFreshToken = async (
    currentToken: string | null,
    refreshFn: () => Promise<void>
): Promise<string | null> => {
    const now = Date.now() / 1000;

    try {
        if (!currentToken) return null;
        const { exp } = jwtDecode<{ exp: number }>(currentToken);

        if (exp > now) return currentToken;

        if (!refreshInProgress) {
            refreshInProgress = refreshFn()
                .then(() => {
                    const newToken = localStorage.getItem(TOKEN_KEY);
                    return newToken ?? null;
                })
                .finally(() => {
                    refreshInProgress = null;
                });
        }

        const newToken = await refreshInProgress;

        if (!newToken) {
            toast.error("Session expired. Please log in again.");
        }

        return newToken;
    } catch (err) {
        console.error("Error ensuring fresh token", err);
        return null;
    }
};
