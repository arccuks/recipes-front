import { IBaseModel } from "./IBaseModel";
import { IIngredient } from "./IIngredient";
import { ITag } from "./ITag";

export interface IRecipeSearchDto extends IBaseModel {
    name: string;
    durationMin: number;
    durationMax: number;
    ingredients: IIngredient[];
    tags: ITag[];
}
