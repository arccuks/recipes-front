import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { ensureFreshToken } from "../auth/TokenManager";
import { HttpMethod } from "../constants/HttpMethod";
import { TOKEN_KEY } from "../constants/Keys";

export interface IMakeRequest {
    method?: HttpMethod;
    body?: BodyInit;
    headers?: HeadersInit;
    url: string;
}

export interface IErrorResponse {
    error?: boolean;
    message?: string;
}

export const useRequestBuilder = () => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [loading, setLoading] = useState(false);
    const { isAuthenticated, refreshAuthToken } = useAuth();

    const makeRequest = async <RT>({
        method = HttpMethod.Get,
        body,
        headers,
        url,
    }: Omit<IMakeRequest, "item">) => {
        setLoading(true);

        try {
            let freshToken = null;
            if (!["auth/refresh", "auth/login"].includes(url)) {
                const token = localStorage.getItem(TOKEN_KEY);
                freshToken = await ensureFreshToken(token, refreshAuthToken); // wait if needed

                if (!freshToken) {
                    return;
                }
            }

            const finalHeaders: Record<string, string> = {};

            if (headers instanceof Headers) {
                headers.forEach((value, key) => {
                    finalHeaders[key] = value;
                });
            } else if (Array.isArray(headers)) {
                headers.forEach(([key, value]) => {
                    finalHeaders[key] = value;
                });
            } else {
                Object.assign(finalHeaders, headers);
            }

            if (!finalHeaders["Content-Type"] && !(body instanceof FormData)) {
                finalHeaders["Content-Type"] = "application/json";
            }

            if (
                !finalHeaders["Authorization"] &&
                freshToken &&
                isAuthenticated
            ) {
                finalHeaders["Authorization"] = `Bearer ${freshToken}`;
            }

            const response = await fetch(`${apiBaseUrl}/api/${url}`, {
                method,
                body,
                headers: finalHeaders,
            });

            if (!response.ok) {
                const contentType = response.headers.get("content-type") || "";

                let errorMessage = `Error ${response.status}`;

                if (contentType.includes("application/json")) {
                    const errorData = await response.json();
                    errorMessage =
                        errorData.message || JSON.stringify(errorData);
                } else {
                    const errorText = await response.text();
                    // Try to extract meaningful message from HTML <pre>
                    const match = errorText.match(/<pre>(.*?)<\/pre>/);
                    errorMessage = match?.[1] || errorText;
                }

                throw new Error(errorMessage);
            }

            return (await response.json()) as RT;
        } catch (error: unknown) {
            const errorMessage: IErrorResponse = { error: true, message: "" };

            if (typeof error === "string") {
                // handled error from api
                errorMessage.message = error;
            } else if (error instanceof Error) {
                // unhandled error
                errorMessage.message = error.message;
            } else if (
                // unhandled error
                typeof error === "object" &&
                error !== null &&
                "message" in error
            ) {
                errorMessage.message = String(error.message);
            }

            return errorMessage;
        } finally {
            setLoading(false);
        }
    };

    const isErrorResponse = (obj: unknown): obj is IErrorResponse => {
        return (
            typeof obj === "object" &&
            obj !== null &&
            "error" in obj &&
            typeof (obj as Record<string, unknown>).error === "boolean"
        );
    };

    const post = async <RT>(props: Omit<IMakeRequest, "method" | "item">) =>
        await request<RT>({ ...props, method: HttpMethod.Post });

    const get = async <RT>(props: Omit<IMakeRequest, "method" | "body">) =>
        await request<RT>({ ...props, method: HttpMethod.Get });

    const put = async <RT>(props: Omit<IMakeRequest, "method" | "item">) =>
        await request<RT>({ ...props, method: HttpMethod.Put });

    const remove = async <RT>(props: Omit<IMakeRequest, "method" | "item">) =>
        await request<RT>({ ...props, method: HttpMethod.Delete });

    const request = async <RT>({
        ...props
    }: IMakeRequest): Promise<RT | IErrorResponse | undefined> => {
        return await makeRequest<RT>({
            ...props,
        });
    };

    return {
        isErrorResponse,
        loading,
        makeRequest,
        post,
        get,
        put,
        remove,
    };
};
