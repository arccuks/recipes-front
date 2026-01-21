import { IBaseModel } from "./IBaseModel";
import { IRecipeIngredient } from "./IRecipeIngredient";
import { IRecipeTag } from "./IRecipeTag";

export interface IRecipe extends IBaseModel {
    name: string;
    description: string;
    duration: number;
    portion: number;
    recipeIngredients: IRecipeIngredient[];
    recipeTags: IRecipeTag[];
    image?: string;
    imageData?: string;
}
