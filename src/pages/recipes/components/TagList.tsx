import { IRecipe } from "../../../interfaces/IRecipe";
import "./List.css";

export interface ITagList {
    recipe: IRecipe;
}

export const TagList = ({ recipe }: ITagList) => {
    return (
        <div className="list">
            {recipe.recipeTags?.map((ri) => ri.tag?.name).join(", ")}
        </div>
    );
};
