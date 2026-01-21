import { IRecipe } from "../../../interfaces/IRecipe";
import "./List.css";

export interface IIngredientList {
    recipe: IRecipe;
}

export const IngredientList = ({ recipe }: IIngredientList) => {
    return (
        <div className="list">
            {recipe.recipeIngredients
                ?.map((ri) => ri.ingredient?.name)
                .join(", ")}
        </div>
    );
};
