import { IBaseModel } from "./IBaseModel";
import { IRecipe } from "./IRecipe";

export interface ITag extends IBaseModel {
    name: string;
    recipes?: IRecipe[];
}
