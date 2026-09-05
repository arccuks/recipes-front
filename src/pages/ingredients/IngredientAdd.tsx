import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { useCreateAction } from "@hooks/useSaveAction";
import { IIngredient } from "../../interfaces/IIngredient";
import { IngredientForm } from "./IngredientForm";

export interface IIngredientsAdd {}

const IngredientsAdd = () => {
    const ingredient = useApi<IIngredient, IIngredient>({
        endpoint: "ingredient",
    });
    const { item, setItem, loading } = ingredient;
    const save = useCreateAction(
        ingredient,
        routes.ingredientEdit.url,
        routes.ingredients.url,
    );

    useEffect(() => {
        setItem({ name: "" });
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <IngredientForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.ingredientAdd.name}
        />
    );
};

export default IngredientsAdd;
