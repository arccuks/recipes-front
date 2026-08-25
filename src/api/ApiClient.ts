import { ApiMessages } from "@constants/ApiMessages";
import { HttpMethod } from "@constants/HttpMethod";

/**
 * A segment appended to the client endpoint (`tag` + `activate` -> `/api/tag/activate`).
 * A leading slash escapes the endpoint: `/auth/unblock` -> `/api/auth/unblock`.
 */
export type ApiPath = string | number | undefined;

export interface IMessageResponse {
    message: string;
}

/** Wiring that `useApi` injects into every client. */
export interface IApiConfig {
    endpoint: string;
    baseUrl: string;
    /** Usually `TokenProvider.get` - null means abandon the request. */
    getToken: () => Promise<string | null>;
    /** How the layer reaches the user. Injected, so the client stays UI-free. */
    onError: (message: string) => void;
    onSuccess: (message: string) => void;
}

export interface IRequestOptions {
    /** Serialised as the request body. */
    body?: unknown;
    /** Serialised as the query string. */
    query?: object;
    /** Toast shown when the request succeeds. */
    success?: string;
    /** Send without an `Authorization` header (login / refresh / logout). */
    anonymous?: boolean;
    /** Swallow the error toast - for fire and forget calls. */
    silent?: boolean;
}

export interface IApiResult<R> {
    ok: boolean;
    data?: R;
    message?: string;
}

const MAX_ERROR_LENGTH = 300;

const parse = <R,>(text: string): R | undefined => {
    if (!text) return undefined;

    try {
        return JSON.parse(text) as R;
    } catch {
        return text as R;
    }
};

/** Pulls a readable message out of a JSON body, an HTML error page or raw text. */
const toMessage = (text: string, status: number) => {
    const body = parse<{ message?: string; title?: string }>(text);

    if (body && typeof body === "object") {
        const message = body.message || body.title;
        if (message) return message;
    }

    const html = text.match(/<pre>([\s\S]*?)<\/pre>/)?.[1];

    return (
        (html || text).trim().slice(0, MAX_ERROR_LENGTH) ||
        ApiMessages.status(status)
    );
};

const toQueryString = (query?: object) => {
    if (!query) return "";

    const params = new URLSearchParams();

    Object.entries(query).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;
        params.append(key, String(value));
    });

    const search = params.toString();

    return search ? `?${search}` : "";
};

/**
 * Transport for one endpoint root: url building, the `Authorization` header, error
 * reporting and the `loading` flag. It knows nothing about records, which is why
 * resources without CRUD semantics extend this one directly:
 *
 * ```ts
 * export class AuthApi extends ApiClient {
 *     login = (credentials: ILoginQueryModel) =>
 *         this.post<ILoginResponse>("login", credentials, { anonymous: true });
 * }
 * ```
 *
 * Resources that *do* have records extend {@link CrudClient} instead. Either way,
 * methods must be arrow properties so they survive destructuring in a component.
 */
export class ApiClient {
    /** Endpoint root, e.g. `tag`. */
    endpoint: string;

    /** True while any request of this client is in flight. */
    loading = false;

    private pending = 0;
    private version = 0;
    private readonly listeners = new Set<() => void>();

    constructor(protected readonly config: IApiConfig) {
        this.endpoint = config.endpoint;
    }

    setEndpoint = (endpoint: string) => {
        this.endpoint = endpoint;
    };

    /**
     * `useSyncExternalStore` contract: the client is the store, so its methods and
     * the data they produce never drift apart the way a hook closure can.
     */
    subscribe = (listener: () => void) => {
        this.listeners.add(listener);

        return () => {
            this.listeners.delete(listener);
        };
    };

    getVersion = () => this.version;

    get = async <R,>(
        path?: ApiPath,
        query?: object,
        options?: IRequestOptions,
    ) => (await this.send<R>(HttpMethod.Get, path, { ...options, query })).data;

    post = async <R,>(
        path?: ApiPath,
        body?: unknown,
        options?: IRequestOptions,
    ) => (await this.send<R>(HttpMethod.Post, path, { ...options, body })).data;

    put = async <R,>(
        path?: ApiPath,
        body?: unknown,
        options?: IRequestOptions,
    ) => (await this.send<R>(HttpMethod.Put, path, { ...options, body })).data;

    delete = async <R,>(path?: ApiPath, options?: IRequestOptions) =>
        (await this.send<R>(HttpMethod.Delete, path, options)).data;

    /** The single place a request is built, authorised, sent and reported on. */
    protected send = async <R,>(
        method: HttpMethod,
        path?: ApiPath,
        options: IRequestOptions = {},
    ): Promise<IApiResult<R>> => {
        const { body, query, success, anonymous, silent } = options;

        this.setPending(this.pending + 1);

        try {
            const headers: Record<string, string> = {
                "Content-Type": "application/json",
            };

            if (!anonymous) {
                // The provider reports its own failures - stay quiet here.
                const token = await this.config.getToken();
                if (!token) return { ok: false, message: ApiMessages.expired };

                headers.Authorization = `Bearer ${token}`;
            }

            const response = await fetch(this.url(path, query), {
                method,
                headers,
                body: body === undefined ? undefined : JSON.stringify(body),
            });

            const text = response.status === 204 ? "" : await response.text();

            if (!response.ok) {
                const message = toMessage(text, response.status);
                if (!silent) this.config.onError(message);

                return { ok: false, message };
            }

            if (success) this.config.onSuccess(success);

            return { ok: true, data: parse<R>(text) };
        } catch (error: unknown) {
            const message =
                (error instanceof Error && error.message) ||
                ApiMessages.unexpected;
            if (!silent) this.config.onError(message);

            return { ok: false, message };
        } finally {
            this.setPending(this.pending - 1);
        }
    };

    /** Wakes every subscriber - call after mutating anything a component renders. */
    protected publish = () => {
        this.version += 1;
        this.listeners.forEach((listener) => listener());
    };

    /** Ref counted, so parallel requests cannot clear each others spinner. */
    private setPending = (pending: number) => {
        this.pending = pending;
        this.loading = pending > 0;
        this.publish();
    };

    private url = (path?: ApiPath, query?: object) => {
        const root = `${this.config.baseUrl.replace(/\/+$/, "")}/api`;
        const raw = path === undefined ? "" : String(path);
        const segments = raw.startsWith("/") ? [raw] : [this.endpoint, raw];

        const suffix = segments
            .map((segment) => segment.replace(/^\/+|\/+$/g, ""))
            .filter(Boolean)
            .join("/");

        return `${root}${suffix ? `/${suffix}` : ""}${toQueryString(query)}`;
    };
}
