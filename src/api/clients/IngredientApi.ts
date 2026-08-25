import { IIngredient } from "@interfaces/IIngredient";
import { CrudClient } from "../CrudClient";
import { useApi } from "../useApi";

/** `ingredient` - CRUD plus the quick add used from the recipe form. */
export class IngredientApi extends CrudClient<IIngredient, IIngredient> {
    /** Like `create`, but hands back the new row so it can be selected right away. */
    add = (name: string) => this.post<IIngredient>("create", { name });
}

export const useIngredientApi = () =>
    useApi({ endpoint: "ingredient", client: IngredientApi });
