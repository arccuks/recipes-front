import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { useCreateAction } from "@hooks/useSaveAction";
import { IRecipe } from "../../interfaces/IRecipe";
import { RecipesForm } from "./RecipesForm";

export interface IRecipesAdd {}

const RecipesAdd = () => {
    const recipe = useApi<IRecipe, IRecipe>({ endpoint: "recipe" });
    const { item, setItem, loading } = recipe;
    const save = useCreateAction(
        recipe,
        routes.recipeEdit.url,
        routes.recipes.url,
    );

    useEffect(() => {
        setItem({
            name: "",
            description: "",
            duration: 0,
            portion: 0,
            recipeIngredients: [],
            recipeTags: [],
            recipeImages: [],
        });
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <RecipesForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.recipeAdd.name}
        />
    );
};

export default RecipesAdd;
