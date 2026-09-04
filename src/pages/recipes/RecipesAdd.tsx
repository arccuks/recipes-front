import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IRecipe } from "../../interfaces/IRecipe";
import { RecipesForm } from "./RecipesForm";

export interface IRecipesAdd {}

const RecipesAdd = () => {
    const { item, create, setItem, loading } = useApi<IRecipe, IRecipe>({
        endpoint: "recipe",
    });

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
            action={create}
            setItem={setItem}
            loading={loading}
            header={routes.recipeAdd.name}
        />
    );
};

export default RecipesAdd;
