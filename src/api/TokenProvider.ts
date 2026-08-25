import { ensureFreshToken } from "@/auth/TokenManager";
import { ApiMessages } from "@constants/ApiMessages";
import { TOKEN_KEY } from "@constants/Keys";

/**
 * Turns "give me a usable access token" into one call, so the transport layer never
 * has to know about JWTs, storage or the refresh handshake.
 */
export class TokenProvider {
    private refresh: () => Promise<void>;
    private readonly report: (message: string) => void;

    constructor(
        refresh: () => Promise<void>,
        report: (message: string) => void,
    ) {
        this.refresh = refresh;
        this.report = report;
    }

    /** `refreshAuthToken` changes identity with the auth context - keep it current. */
    setRefresh = (refresh: () => Promise<void>) => {
        this.refresh = refresh;
    };

    /**
     * Refreshes an expired token before handing it over - the reason a stale token
     * no longer costs a request. Null means the caller should abandon the request.
     */
    get = async (): Promise<string | null> => {
        const token = localStorage.getItem(TOKEN_KEY);

        if (!token) {
            this.report(ApiMessages.expired);
            return null;
        }

        // Waits for an in-flight refresh; a failed one reports itself.
        return await ensureFreshToken(token, () => this.refresh());
    };
}
