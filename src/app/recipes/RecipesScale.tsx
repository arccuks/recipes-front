import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IRecipe } from "../../interfaces/IRecipe";
import { RecipesForm } from "./RecipesForm";

const RecipesScale = () => {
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
            header={routes.recipeScale.name}
            scalePortions
            disabledInputs
        />
    );
};

export default RecipesScale;
