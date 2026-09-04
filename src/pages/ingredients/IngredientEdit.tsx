import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IIngredient } from "../../interfaces/IIngredient";
import { IngredientForm } from "./IngredientForm";

export interface IIngredientsEdit {
    id: string;
}

const IngredientEdit = () => {
    const { item, update, setItem, find, loading } = useApi<IIngredient, IIngredient>({
        endpoint: "ingredient",
    });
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
            action={update}
            setItem={setItem}
            loading={loading}
            header={routes.ingredientEdit.name}
        />
    );
};

export default IngredientEdit;
