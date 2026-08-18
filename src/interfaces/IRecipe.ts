import { IBaseModel } from "./IBaseModel";
import { IRecipeImage } from "./IRecipeImage";
import { IRecipeIngredient } from "./IRecipeIngredient";
import { IRecipeTag } from "./IRecipeTag";

export interface IRecipe extends IBaseModel {
    name: string;
    description: string;
    duration: number;
    portion: number;
    recipeIngredients: IRecipeIngredient[];
    recipeTags: IRecipeTag[];
    recipeImages: IRecipeImage[];
}
