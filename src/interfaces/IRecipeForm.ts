import { IForm } from "./IForm";

export interface IRecipeForm<T> extends IForm<T> {
    scalePortions?: boolean;
}
