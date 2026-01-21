import { IBaseModel } from "./IBaseModel";
import { IRecipe } from "./IRecipe";
import { ITag } from "./ITag";

export interface IRecipeTag extends IBaseModel {
    tagId: number;
    recipeId: number;
    recipe?: IRecipe;
    tag?: ITag;
}
