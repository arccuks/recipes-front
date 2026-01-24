import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IIngredient } from "../../interfaces/IIngredient";
import { IngredientForm } from "./IngredientForm";

export interface IIngredientsEdit {
    id: string;
}

const IngredientEdit = () => {
    const {
        item,
        update,
        setItem,
        post: get,
    } = useApi<IIngredient, IIngredient>({
        endpoint: "ingredient",
    });
    const { id } = useParams();

    useEffect(() => {
        get({ id } as IIngredient);
    }, [get, id]);

    if (!item) {
        return null;
    }

    return (
        <IngredientForm
            item={item}
            action={update}
            setItem={setItem}
            header={routes.ingredientEdit.name}
        />
    );
};

export default IngredientEdit;
