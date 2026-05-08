import { useCallback, useContext } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../auth/AuthContext";
import { ensureFreshToken } from "../auth/TokenManager";
import { HttpMethod } from "../constants/HttpMethod";
import { TOKEN_KEY } from "../constants/Keys";

export interface IApi {
    endpoint: string;
}

export interface IResponseApiModel<R> {
    message?: string;
    data?: R;
}

export interface IErrorModel {
    message: string;
}

export const useApi2 = <Q, R>({ endpoint }: IApi) => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
    const { refreshAuthToken } = useContext(AuthContext);

    const constructUrl = useCallback(
        (item?: Q) => {
            const baseUrl = `${apiBaseUrl}/api/${endpoint}`;
            if (item && typeof item === "object") {
                const queryParams = new URLSearchParams(
                    item as Record<string, string>
                );
                return `${baseUrl}?${queryParams.toString()}`;
            }
            return baseUrl;
        },
        [apiBaseUrl, endpoint]
    );

    const getHeaders = useCallback((token: string | null) => {
        const headers: Record<string, string> = {
            "Content-Type": "application/json",
        };

        if (token) headers.Authorization = `Bearer ${token}`;

        return headers;
    }, []);

    const fetchData = useCallback(
        async (
            method: HttpMethod,
            item?: Q
        ): Promise<IResponseApiModel<R> | null> => {
            try {
                let freshToken = null;

                if (!["auth/refresh", "auth/login"].includes(endpoint)) {
                    const token = localStorage.getItem(TOKEN_KEY);
                    freshToken = await ensureFreshToken(
                        token,
                        refreshAuthToken
                    ); // wait if needed

                    if (!freshToken) {
                        toast.error("Session expired. Please log in again.");
                        return null;
                    }
                }

                const url = constructUrl(
                    method === HttpMethod.Get ? item : undefined
                );

                const options: RequestInit = {
                    method,
                    headers: getHeaders(freshToken),
                };

                if ((method === HttpMethod.Post || method === HttpMethod.Put) && item) {
                    options.body = JSON.stringify(item);
                }

                const response = await fetch(url, options);
                if (!response.ok) throw new Error(await response.text());

                const data = await response.json();
                return { data };
            } catch (error: unknown) {
                let message = (error as Error)?.message || "";
                try {
                    message = JSON.parse(message)?.message || message;
                } catch {
                    // raw text or HTML — use as-is
                }
                toast.error(message || "An unexpected error occurred.");
                return { message };
            }
        },
        [constructUrl, endpoint, getHeaders, refreshAuthToken]
    );

    const post = useCallback(
        (item?: Q) => fetchData(HttpMethod.Post, item),
        [fetchData]
    );

    const get = useCallback(
        (item?: Q) => fetchData(HttpMethod.Get, item),
        [fetchData]
    );

    const put = useCallback(
        (item?: Q) => fetchData(HttpMethod.Put, item),
        [fetchData]
    );

    return {
        post,
        get,
        put,
    };
};
