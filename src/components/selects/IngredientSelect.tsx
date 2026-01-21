import { useEffect } from "react";
import { MultiValue } from "react-select";
import { useApi } from "../../hooks/useApi";
import { IIngredient } from "../../interfaces/IIngredient";
import { BaseMultiSelect, IMultiValueOption } from "./BaseMultiSelect";

export interface IIngredientSelect {
    ingredients: IIngredient[];
    onIngredientChange: (
        newValues: MultiValue<IMultiValueOption<IIngredient>>
    ) => void;
    hideLabel?: boolean;
}

export const IngredientSelect = ({
    onIngredientChange,
    ingredients,
    hideLabel,
}: IIngredientSelect) => {
    const { post: get, data } = useApi<IIngredient, IIngredient>({
        endpoint: "ingredient",
    });

    useEffect(() => {
        get();
    }, [get]);

    const toOption = (ingredients: IIngredient[]) => {
        return ingredients.map((ingredient) => ({
            label: ingredient.name,
            value: ingredient.id!,
            original: ingredient,
        }));
    };

    return (
        <BaseMultiSelect<IIngredient>
            label={hideLabel ? undefined : "Sastāvdaļas"}
            options={toOption(data)}
            value={toOption(ingredients)}
            onChange={onIngredientChange}
            className="container"
        />
    );
};
