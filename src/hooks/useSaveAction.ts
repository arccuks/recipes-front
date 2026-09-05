import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { CrudClient } from "@api";
import { IBaseModel } from "@interfaces/IBaseModel";

/**
 * The save handlers a page hands its form. Navigation lives here, not in the form:
 * the form owns the fields, the page owns where a successful save leads. Neither
 * hook navigates when the request fails - the user stays on the form with
 * everything they typed, next to the error toast.
 */

/**
 * Create, then continue on the new record's edit page:
 *
 * ```ts
 * const save = useCreateAction(recipe, routes.recipeEdit.url, routes.recipes.url);
 * ```
 *
 * The add page is replaced in history, so Back returns to the list rather than to
 * an add form for a record that now exists. Falls back to `listUrl` on the rare
 * create that answers without a row.
 */
export const useCreateAction = <T extends IBaseModel, Q>(
    client: CrudClient<T, Q>,
    editUrl: (id: string | number) => string,
    listUrl: string,
) => {
    const navigate = useNavigate();

    return useCallback(async () => {
        const success = await client.create();

        if (!success) {
            return false;
        }

        // Read after the await - `create` has adopted the created row by now.
        const id = client.item?.id;

        navigate(id === undefined ? listUrl : editUrl(id), { replace: true });

        return true;
    }, [client, navigate, editUrl, listUrl]);
};

/** Update, then go back to the list. */
export const useUpdateAction = <T extends IBaseModel, Q>(
    client: CrudClient<T, Q>,
    listUrl: string,
) => {
    const navigate = useNavigate();

    return useCallback(async () => {
        const success = await client.update();

        if (success) {
            navigate(listUrl);
        }

        return success;
    }, [client, navigate, listUrl]);
};
