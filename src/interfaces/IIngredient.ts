import { IBaseModel } from "./IBaseModel";
import { IRecipe } from "./IRecipe";

export interface IIngredient extends IBaseModel {
    name: string;
    recipes?: IRecipe[];
}
