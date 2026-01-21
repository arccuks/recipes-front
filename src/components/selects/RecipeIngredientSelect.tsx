import { ChangeEvent, ReactNode, useEffect, useState } from "react";
import { MultiValue } from "react-select";
import { toast } from "react-toastify";
import { useApi } from "../../hooks/useApi";
import { useRequestBuilder } from "../../hooks/useRequestBuilder";
import { IIngredient } from "../../interfaces/IIngredient";
import { IRecipeIngredient } from "../../interfaces/IRecipeIngredient";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { Input } from "../input/Input";
import { BaseMultiSelect, IMultiValueOption } from "./BaseMultiSelect";
import "./RecipeIngredientSelect.css";

export interface IRecipeIngredientSelect {
    recipeIngredients: IRecipeIngredient[];
    onAmountChange: (
        event: React.ChangeEvent<HTMLInputElement>,
        newRecipeIngredient: IRecipeIngredient
    ) => void;
    onUomChange: (
        event: React.ChangeEvent<HTMLInputElement>,
        newRecipeIngredient: IRecipeIngredient
    ) => void;
    onIngredientChange: (
        newValues: MultiValue<IMultiValueOption<IIngredient>>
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

    const onAddButtonClick = async () => {
        if (!input) {
            return;
        }

        let newIngredient = {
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
                <span className="text-sm text-[var(--color-text-primary)]">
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
            <div className="recipe-ingredient-form bg-[var(--color-surface-alt)]">
                {!recipeIngredients?.length && (
                    <div className="info">Nav izvēlētas sastāvdaļas</div>
                )}
                {recipeIngredients.map((recipeIngredient) => {
                    return (
                        <div
                            key={recipeIngredient.ingredientId}
                            className="item"
                        >
                            <header>{recipeIngredient.ingredient?.name}</header>
                            <div className="inputs">
                                <Input
                                    type="number"
                                    onChange={(
                                        event: ChangeEvent<HTMLInputElement>
                                    ) => {
                                        onAmountChange(event, recipeIngredient);
                                    }}
                                    label="Daudzums"
                                    value={recipeIngredient.amount * scale}
                                    disabled={disabled}
                                />
                                <Input
                                    onChange={(
                                        event: ChangeEvent<HTMLInputElement>
                                    ) => {
                                        onUomChange(event, recipeIngredient);
                                    }}
                                    label="Mērvienība"
                                    value={recipeIngredient.uom}
                                    disabled={disabled}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </BaseMultiSelect>
    );
};

export default RecipeIngredientSelect;
