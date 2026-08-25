import { Dispatch, SetStateAction } from "react";
import { ApiMessages } from "@constants/ApiMessages";
import { HttpMethod } from "@constants/HttpMethod";
import { IBaseModel } from "@interfaces/IBaseModel";
import { ApiClient, ApiPath } from "./ApiClient";

/**
 * A resource with records on top of {@link ApiClient}: the five CRUD calls and the
 * `data` / `item` they fill. Reads are POST based, which is this API's convention.
 *
 * Plain CRUD needs no subclass - `useApi({ endpoint: "tag" })` returns one of these.
 * Extra endpoints are added by extending it with arrow properties, so they survive
 * destructuring:
 *
 * ```ts
 * export class TagApi extends CrudClient<ITag, ITag> {
 *     activate = (active: boolean) => this.post<ITag>("activate", { active });
 * }
 * export const useTagApi = () => useApi({ endpoint: "tag", client: TagApi });
 * ```
 */
export class CrudClient<
    T extends IBaseModel = IBaseModel,
    Q = Partial<T>,
> extends ApiClient {
    /** Rows from the last read. */
    data: T[] = [];

    /** The record the forms edit - filled by `find`, seeded by `setItem`. */
    item?: T;

    setData: Dispatch<SetStateAction<T[]>> = (value) => {
        this.data = typeof value === "function" ? value(this.data) : value;
        this.publish();
    };

    setItem: Dispatch<SetStateAction<T | undefined>> = (value) => {
        this.item = typeof value === "function" ? value(this.item) : value;
        this.publish();
    };

    /** `POST {endpoint}` - the list / search endpoint. Fills `data` and `item`. */
    list = async (query?: Q): Promise<boolean> => {
        const result = await this.send<T | T[]>(HttpMethod.Post, undefined, {
            body: query,
        });

        if (result.ok) this.receive(result.data);

        return result.ok;
    };

    /** `POST {endpoint}/{id}` - a single record. Fills `item`. */
    find = async (id: ApiPath = this.item?.id): Promise<boolean> => {
        const result = await this.send<T | T[]>(HttpMethod.Post, id);

        if (result.ok) this.receive(result.data);

        return result.ok;
    };

    /** `POST {endpoint}/create` - defaults to the item held in state. */
    create = async (item: unknown = this.item): Promise<boolean> =>
        (
            await this.send(HttpMethod.Post, "create", {
                body: item,
                success: ApiMessages.created,
            })
        ).ok;

    /** `PUT {endpoint}/{id}` - defaults to the item held in state. */
    update = async (item: T | undefined = this.item): Promise<boolean> =>
        (
            await this.send(HttpMethod.Put, item?.id, {
                body: item,
                success: ApiMessages.updated,
            })
        ).ok;

    /** `DELETE {endpoint}/{id}` - drops the row from `data` on success. */
    remove = async (item: T | undefined = this.item): Promise<boolean> => {
        const result = await this.send(HttpMethod.Delete, item?.id, {
            success: ApiMessages.removed,
        });

        if (result.ok) {
            this.setData((rows) => rows.filter((row) => row.id !== item?.id));
        }

        return result.ok;
    };

    /** A read returns either a row or a collection - keep both views in sync. */
    protected receive = (payload?: T | T[]) => {
        const rows = Array.isArray(payload)
            ? payload
            : payload
              ? [payload]
              : [];

        this.setData(rows);
        this.setItem(Array.isArray(payload) ? rows[0] : payload);
    };
}
