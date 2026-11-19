import { useEffect, useState, useSyncExternalStore } from "react";
import { toast } from "react-toastify";
import { useAuth } from "@/auth/AuthContext";
import { IBaseModel } from "@interfaces/IBaseModel";
import { ApiClient, IApiConfig } from "./ApiClient";
import { CrudClient } from "./CrudClient";
import { TokenProvider } from "./TokenProvider";

// The one place the API layer is told how to reach the user.
// Keyed by message, so parallel requests failing the same way show one toast, not a stack.
const onError = (message: string) =>
    toast.error(message, { toastId: message });
const onSuccess = (message: string) => toast.success(message);

export interface IUseApiOptions<C> {
    /** Endpoint root, without `/api/` - e.g. `tag` or `user-devices/12`. */
    endpoint: string;
    /** `CrudClient` / `ApiClient` subclass, when the resource needs more endpoints. */
    client?: new (config: IApiConfig) => C;
}

/**
 * The single entry point to the API.
 *
 * ```ts
 * const tag = useApi<ITag, ITag>({ endpoint: "tag" });   // plain CRUD
 * const user = useUserApi();                             // client with extra endpoints
 * ```
 *
 * One client instance lives per component and owns its own `data` / `item` /
 * `loading`; the component subscribes to it. That keeps every method identity
 * stable, so they can be used as effect dependencies:
 * `useEffect(() => { list(); }, [list])`.
 */
export const useApi = <
    T extends IBaseModel = IBaseModel,
    Q = Partial<T>,
    C = CrudClient<T, Q>,
>(
    options: string | IUseApiOptions<C>,
): C => {
    const { endpoint, client: Client } =
        typeof options === "string"
            ? { endpoint: options, client: undefined }
            : options;

    const { refreshAuthToken } = useAuth();

    const [tokens] = useState(
        () => new TokenProvider(refreshAuthToken, onError),
    );

    // Typed as the lean base: the hook only ever touches transport level members,
    // so a client that has no records (AuthApi, ProfileApi) fits here too.
    const [client] = useState<ApiClient>(() => {
        const Constructor = (Client ?? CrudClient) as unknown as new (
            config: IApiConfig,
        ) => ApiClient;

        return new Constructor({
            endpoint,
            baseUrl: import.meta.env.VITE_API_BASE_URL,
            getToken: tokens.get,
            onError,
            onSuccess,
        });
    });

    // Runs before the effects of the component that owns this hook, so a refetch
    // triggered by the same route change already sees the new endpoint.
    useEffect(() => {
        client.setEndpoint(endpoint);
        tokens.setRefresh(refreshAuthToken);
    }, [client, tokens, endpoint, refreshAuthToken]);

    useSyncExternalStore(client.subscribe, client.getVersion);

    return client as unknown as C;
};
