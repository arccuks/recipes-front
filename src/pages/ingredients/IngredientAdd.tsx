import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IIngredient } from "../../interfaces/IIngredient";
import { IngredientForm } from "./IngredientForm";

export interface IIngredientsAdd {}

const IngredientsAdd = () => {
    const { item, create, setItem, loading } = useApi<IIngredient, IIngredient>({
        endpoint: "ingredient",
    });

    useEffect(() => {
        setItem({ name: "" });
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <IngredientForm
            item={item}
            action={create}
            setItem={setItem}
            loading={loading}
            header={routes.ingredientAdd.name}
        />
    );
};

export default IngredientsAdd;
