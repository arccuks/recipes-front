import { ChangeEvent, ReactNode, useEffect, useState } from "react";
import { MultiValue } from "react-select";
import { toast } from "react-toastify";
import { useApi } from "../../hooks/useApi";
import { useRequestBuilder } from "../../hooks/useRequestBuilder";
import { IIngredient } from "../../interfaces/IIngredient";
import { IRecipeIngredient } from "../../interfaces/IRecipeIngredient";
import { Close } from "@carbon/icons-react";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { BaseMultiSelect, IMultiValueOption } from "./BaseMultiSelect";
import "./RecipeIngredientSelect.css";

export interface IRecipeIngredientSelect {
    recipeIngredients: IRecipeIngredient[];
    onAmountChange: (
        event: React.ChangeEvent<HTMLInputElement>,
        newRecipeIngredient: IRecipeIngredient,
    ) => void;
    onUomChange: (
        event: React.ChangeEvent<HTMLInputElement>,
        newRecipeIngredient: IRecipeIngredient,
    ) => void;
    onIngredientChange: (
        newValues: MultiValue<IMultiValueOption<IIngredient>>,
    ) => void;
    scale?: number;
    disabled?: boolean;
}

const RecipeIngredientSelect = ({
    onAmountChange,
    onUomChange,
    onIngredientChange,
    recipeIngredients,
    scale = 1,
    disabled,
}: IRecipeIngredientSelect) => {
    const [input, setInput] = useState<undefined | string>("");
    const { post, isErrorResponse } = useRequestBuilder();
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

    const values = recipeIngredients.map((ri) => ri.ingredient!);

    const onRemoveIngredient = (ingredientId: string | number) => {
        const remaining = values.filter((v) => v.id !== ingredientId);
        onIngredientChange(toOption(remaining));
    };

    const onAddButtonClick = async () => {
        if (!input) {
            return;
        }

        const newIngredient = {
            name: input,
        };

        const ingredient = await post<IIngredient>({
            url: "ingredient/create",
            body: JSON.stringify(newIngredient),
        });
        if (isErrorResponse(ingredient)) {
            toast.error(ingredient.message);
            return;
        }
        if (!ingredient) {
            toast.error("Neparedzēta kļūda ātri pievienojot sastāvdaļu!");
            return;
        }

        toast.success(`Veiksmīgi pievienota sastāvdaļa - "${input}"`);

        data.push(ingredient);
        onIngredientChange([...toOption(values), ...toOption([ingredient])]);
        setInput("");
    };

    const noOptionsElement = (): ReactNode => {
        return (
            <span className="flex gap-3 items-center ">
                <span className="text-sm text-(--color-text-primary)">
                    Nekas netika atrasts
                </span>
                <ButtonFilled onClick={onAddButtonClick}>
                    Pievienot
                </ButtonFilled>
            </span>
        );
    };

    const onInputChange = (newInput: string) => {
        setInput(newInput);
    };

    return (
        <BaseMultiSelect<IIngredient>
            label="Receptes sastāvdaļas"
            options={toOption(data)}
            value={toOption(values)}
            onChange={onIngredientChange}
            className="container flat"
            disabled={disabled}
            noOptionsElement={noOptionsElement}
            onInputChange={onInputChange}
            input={input}
        >
            <div className="recipe-ingredient-form bg-(--color-surface-alt)">
                {!recipeIngredients?.length && (
                    <div className="info">Nav izvēlētas sastāvdaļas</div>
                )}
                {recipeIngredients.length > 0 && (
                    <table className="recipe-ingredient-table">
                        <thead>
                            <tr>
                                <th>Sastāvdaļa</th>
                                <th>Daudzums</th>
                                <th>Mērvienība</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {recipeIngredients.map((recipeIngredient) => (
                                <tr key={recipeIngredient.ingredientId}>
                                    <td className="ingredient-name">
                                        {recipeIngredient.ingredient?.name}
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            className="table-input"
                                            onChange={(
                                                event: ChangeEvent<HTMLInputElement>,
                                            ) => {
                                                onAmountChange(
                                                    event,
                                                    recipeIngredient,
                                                );
                                            }}
                                            value={
                                                recipeIngredient.amount * scale
                                            }
                                            disabled={disabled}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            className="table-input"
                                            onChange={(
                                                event: ChangeEvent<HTMLInputElement>,
                                            ) => {
                                                onUomChange(
                                                    event,
                                                    recipeIngredient,
                                                );
                                            }}
                                            value={recipeIngredient.uom}
                                            disabled={disabled}
                                        />
                                    </td>
                                    {!disabled && (
                                        <td>
                                            <button
                                                type="button"
                                                className="remove-btn"
                                                onClick={() =>
                                                    onRemoveIngredient(
                                                        recipeIngredient.ingredientId,
                                                    )
                                                }
                                            >
                                                <Close size={16} />
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </BaseMultiSelect>
    );
};

export default RecipeIngredientSelect;
