import { IBaseModel } from "./IBaseModel";
import { IIngredient } from "./IIngredient";

export interface IRecipeIngredient extends IBaseModel {
    amount: number;
    uom: string;
    ingredientId: number;
    recipeId: number;
    ingredient?: IIngredient;
}
