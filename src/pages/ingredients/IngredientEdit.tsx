import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { useUpdateAction } from "@hooks/useSaveAction";
import { IIngredient } from "../../interfaces/IIngredient";
import { IngredientForm } from "./IngredientForm";

export interface IIngredientsEdit {
    id: string;
}

const IngredientEdit = () => {
    const ingredient = useApi<IIngredient, IIngredient>({
        endpoint: "ingredient",
    });
    const { item, setItem, find, loading } = ingredient;
    const save = useUpdateAction(ingredient, routes.ingredients.url);
    const { id } = useParams();

    useEffect(() => {
        find(id);
    }, [find, id]);

    if (!item) {
        return null;
    }

    return (
        <IngredientForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.ingredientEdit.name}
        />
    );
};

export default IngredientEdit;
