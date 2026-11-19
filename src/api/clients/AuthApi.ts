import { ILoginQueryModel } from "@interfaces/ILoginQueryModel";
import { ILoginResponse } from "@interfaces/ILoginResponse";
import { ApiClient } from "../ApiClient";
import { useApi } from "../useApi";

/**
 * `auth/*`.
 *
 * Every call here is anonymous: attaching a token would send the token flow back
 * through the refresh it is trying to produce.
 */
export class AuthApi extends ApiClient {
    login = (credentials: ILoginQueryModel) =>
        this.post<ILoginResponse>("login", credentials, { anonymous: true });

    /** Silent - `AuthProvider.refreshAuthToken` reports a dead session exactly once. */
    refresh = (refreshToken: string) =>
        this.post<ILoginResponse>(
            "refresh",
            { refreshToken },
            { anonymous: true, silent: true },
        );

    /** Fire and forget - the session is being dropped either way. */
    logout = (refreshToken: string | null) =>
        this.post(
            "logout",
            { refreshToken },
            { anonymous: true, silent: true },
        );
}

export const useAuthApi = () => useApi({ endpoint: "auth", client: AuthApi });
