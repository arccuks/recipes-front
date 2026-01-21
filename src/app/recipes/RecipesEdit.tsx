import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IRecipe } from "../../interfaces/IRecipe";
import { RecipesForm } from "./RecipesForm";

export interface IRecipesEdit {
    id: string;
}

const RecipesEdit = () => {
    const {
        item,
        update,
        setItem,
        post: get,
    } = useApi<IRecipe, IRecipe>({
        endpoint: "recipe",
    });
    const { id } = useParams();

    useEffect(() => {
        get({ id } as IRecipe);
    }, [get, id]);

    if (!item) {
        return null;
    }

    return (
        <RecipesForm
            item={item}
            action={update}
            setItem={setItem}
            header={routes.recipeEdit.name}
        />
    );
};

export default RecipesEdit;
