import { createColumnHelper } from "@tanstack/react-table";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../auth/AuthContext";
import { ensureFreshToken } from "../auth/TokenManager";
import { TOKEN_KEY } from "../constants/Keys";
import { IBaseModel } from "../interfaces/IBaseModel";

export interface IApi {
    endpoint:
        | "recipe"
        | "ingredient"
        | "tag"
        | "user"
        | "permission"
        | "role"
        | string;
    host?: string;
    port?: string;
}

export interface IResponse extends Response {
    message: string;
}

export const useApi = <T extends IBaseModel, Q extends IBaseModel>({
    endpoint,
}: IApi) => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
    const { refreshAuthToken } = useAuth();

    const columnHelper = createColumnHelper<T>();
    const [data, setData] = useState<T[]>([]);
    const [item, setItem] = useState<T | undefined>();
    const [loading, setLoading] = useState(false);
    const { isAuthenticated } = useAuth();

    const handleError = useCallback(
        (error: unknown) => {
            console.error(`Error fetching ${endpoint}:`, error);
            return false;
        },
        [endpoint]
    );

    const constructUrl = useCallback(
        (id?: string | number) => `${apiBaseUrl}/api/${endpoint}/${id || ""}`,
        [endpoint, apiBaseUrl]
    );

    const post = useCallback(
        async (item?: Q): Promise<boolean> => {
            setLoading(true);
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
                        return false;
                    }
                }

                const url = constructUrl(item?.id);

                const headers = {
                    "Content-Type": "application/json",
                    Authorization: "",
                };

                if (isAuthenticated) {
                    headers.Authorization = `Bearer ${freshToken}`;
                }

                const response = await fetch(url, {
                    method: "post",
                    body: JSON.stringify(item),
                    headers,
                });
                if (!response.ok)
                    throw new Error(`HTTP error! Status: ${response.status}`);
                const _data = await response.json();
                setData(_data);
                setItem(Array.isArray(_data) ? _data[0] : _data);
                return true;
            } catch (error: unknown) {
                return handleError(error);
            } finally {
                setTimeout(() => {
                    setLoading(false);
                }, 1000);
            }
        },
        [endpoint, constructUrl, isAuthenticated, refreshAuthToken, handleError]
    );

    const get = useCallback(
        async (item?: Q): Promise<boolean> => {
            setLoading(true);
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
                        return false;
                    }
                }

                const url = constructUrl(item?.id);

                const headers = {
                    "Content-Type": "application/json",
                    Authorization: "",
                };

                if (isAuthenticated) {
                    headers.Authorization = `Bearer ${freshToken}`;
                }

                const response = await fetch(url, {
                    method: "get",
                    headers,
                });
                if (!response.ok)
                    throw new Error(`HTTP error! Status: ${response.status}`);
                const _data = await response.json();
                setData(_data);
                setItem(Array.isArray(_data) ? _data[0] : _data);
                return true;
            } catch (error: unknown) {
                return handleError(error);
            } finally {
                setTimeout(() => {
                    setLoading(false);
                }, 1000);
            }
        },
        [endpoint, constructUrl, isAuthenticated, refreshAuthToken, handleError]
    );

    const makeRequest = useCallback(
        async (method: string, id?: string | number): Promise<boolean> => {
            try {
                const headers = {
                    "Content-Type": "application/json",
                    Authorization: "",
                };

                if (isAuthenticated) {
                    const token = localStorage.getItem(TOKEN_KEY);

                    headers.Authorization = `Bearer ${token}`;
                }

                const url = constructUrl(id);
                const response = (await fetch(url, {
                    method,
                    body: method !== "get" ? JSON.stringify(item) : undefined,
                    headers,
                })) as IResponse;

                if (!response.ok) {
                    const responseString = await response.text();

                    let body = { message: "" };
                    try {
                        body = JSON.parse(responseString);
                    } catch {
                        body = { message: responseString };
                    }

                    if (body.message) {
                        const message = body.message;
                        toast.error(message);
                        throw new Error(`${message}`);
                    }

                    throw new Error(`${response.status}`);
                }

                switch (method) {
                    case "put": {
                        toast.success("Ieraksts labots");
                        break;
                    }
                    case "post": {
                        toast.success("Ieraksts izveidots");
                        break;
                    }
                    case "delete": {
                        toast.success("Ieraksts dzēsts");
                        break;
                    }
                }

                return true;
            } catch (error) {
                return handleError(error);
            }
        },
        [constructUrl, isAuthenticated, handleError, item]
    );

    const create = useCallback(
        () => makeRequest("post", "create"),
        [makeRequest]
    );
    const update = useCallback(
        () => makeRequest("put", item?.id),
        [makeRequest, item]
    );
    const remove = useCallback(
        async (itemToRemove = item) => {
            const success = await makeRequest("delete", itemToRemove?.id);
            if (success)
                setData(
                    data.filter((value_1) => value_1.id !== itemToRemove?.id)
                );
            return success;
        },
        [makeRequest, item, setData, data]
    );

    return {
        get,
        post,
        create,
        update,
        columnHelper,
        data,
        setData,
        item,
        setItem,
        remove,
        loading,
    };
};
