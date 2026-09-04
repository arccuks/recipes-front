import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IRecipe } from "../../interfaces/IRecipe";
import { RecipesForm } from "./RecipesForm";

const RecipesScale = () => {
    const { item, update, setItem, find, loading } = useApi<IRecipe, IRecipe>({
        endpoint: "recipe",
    });
    const { id } = useParams();

    useEffect(() => {
        find(id);
    }, [find, id]);

    if (!item) {
        return null;
    }

    return (
        <RecipesForm
            item={item}
            action={update}
            setItem={setItem}
            loading={loading}
            header={routes.recipeScale.name}
            scalePortions
            disabledInputs
        />
    );
};

export default RecipesScale;
