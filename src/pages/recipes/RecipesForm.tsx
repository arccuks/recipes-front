import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { DefaultForm } from "@components/form/DefaultForm";
import { Input } from "@components/input/Input";
import { IMultiValueOption } from "@components/selects/BaseMultiSelect";
import RecipeIngredientSelect from "@components/selects/RecipeIngredientSelect";
import { TagSelect } from "@components/selects/TagSelect";
import { lazy, Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MultiValue } from "react-select";
import { routes } from "../../constants/routes";
import { IIngredient } from "../../interfaces/IIngredient";
import { IRecipe } from "../../interfaces/IRecipe";
import { IRecipeForm } from "../../interfaces/IRecipeForm";
import { IRecipeImage } from "../../interfaces/IRecipeImage";
import { IRecipeIngredient } from "../../interfaces/IRecipeIngredient";
import { ITag } from "../../interfaces/ITag";
import { RecipeImages } from "./components/RecipeImages";

const TextEditor = lazy(() => import("@components/text-editor/TextEditor"));

export const RecipesForm = ({
    item,
    setItem,
    action,
    scalePortions,
    disabledInputs,
    loading,
}: IRecipeForm<IRecipe>) => {
    const navigate = useNavigate();

    const [scale, setScale] = useState(item.portion);

    const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, name: event.target.value });
    };

    const onDescriptionChange = (description: string) => {
        setItem({ ...item, description });
    };

    const onDurationChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, duration: Number(event.target.value) });
    };

    const onPortionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, portion: Number(event.target.value) });
    };

    const handleSaveClick = async () => {
        if (loading) {
            return;
        }

        await action();
    };

    const onTagChange = (newValues: MultiValue<IMultiValueOption<ITag>>) => {
        const mappedValues = newValues.map((newValue) => {
            return {
                tagId: Number(newValue.value),
                recipeId: Number(item.id),
                tag: newValue.original,
            };
        });

        setItem({
            ...item,
            recipeTags: mappedValues,
        });
    };

    const onIngredientChange = (
        newValues: MultiValue<IMultiValueOption<IIngredient>>,
    ) => {
        const mappedValues = newValues
            .map((newValue) => {
                const existingRecipeIngredient = item.recipeIngredients?.find(
                    (recipeIngredient) =>
                        recipeIngredient.ingredientId === newValue.value,
                );

                return {
                    ingredientId: Number(newValue.value),
                    recipeId: Number(item.id),
                    amount: existingRecipeIngredient?.amount || 0,
                    uom: existingRecipeIngredient?.uom || "",
                    ingredient: newValue.original,
                };
            })
            .sort(byIngredientId);

        setItem({
            ...item,
            recipeIngredients: mappedValues,
        });
    };

    const onAmountChange = (
        event: React.ChangeEvent<HTMLInputElement>,
        newRecipeIngredient: IRecipeIngredient,
    ) => {
        newRecipeIngredient.amount = Number(event.target.value || 0);

        const otherIngredients =
            item.recipeIngredients?.filter(
                (_recipeIngredient) =>
                    _recipeIngredient.ingredientId !==
                    newRecipeIngredient.ingredientId,
            ) || [];

        setItem({
            ...item,
            recipeIngredients: [...otherIngredients, newRecipeIngredient].sort(
                byIngredientId,
            ),
        });
    };

    const onUomChange = (
        event: React.ChangeEvent<HTMLInputElement>,
        newRecipeIngredient: IRecipeIngredient,
    ) => {
        newRecipeIngredient.uom = event.target.value;

        const otherIngredients =
            item.recipeIngredients?.filter(
                (_recipeIngredient) =>
                    _recipeIngredient.ingredientId !==
                    newRecipeIngredient.ingredientId,
            ) || [];

        setItem({
            ...item,
            recipeIngredients: [...otherIngredients, newRecipeIngredient].sort(
                byIngredientId,
            ),
        });
    };

    const onImagesChange = (recipeImages: IRecipeImage[]) => {
        setItem({ ...item, recipeImages });
    };

    const byIngredientId = (a: IRecipeIngredient, b: IRecipeIngredient) => {
        return a.ingredientId - b.ingredientId;
    };

    const extraActions = () => {
        if (!scalePortions) {
            return;
        }

        return (
            <>
                <Input
                    type="number"
                    value={scale}
                    onChange={(event) => {
                        setScale(Number(event.target.value));
                    }}
                    label="Porciju reizinātājs"
                    // inputWrapperClass={`fixed z-10 bg-[var(--color-surface-alt)] max-lg:p-4 rounded-lg
                    //     shadow-(--input-box-shadow)
                    //     max-lg:left-4 max-lg:right-4 max-lg:top-16
                    //     lg:left-8 lg:bottom-16 lg:p-2`}
                />
            </>
        );
    };

    const scaleValue =
        scale <= 0 || item.portion <= 0
            ? 1
            : +(scale / item.portion).toFixed(2);

    const openScale = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();

        navigate(routes.recipeScale.url(item.id!));
    };

    const openChecklist = () => {
        navigate(routes.recipeView.url(item.id!, +scale.toFixed(2)));
    };

    const footerMidButton = () => {
        if (!item.id) {
            return null;
        }

        if (scalePortions) {
            return (
                <ButtonFilled
                    onClick={openChecklist}
                    className="uppercase w-full lg:w-auto"
                    tooltip={{ tooltip: routes.recipeView.name }}
                >
                    Saraksts
                </ButtonFilled>
            );
        }

        return (
            <ButtonFilled
                onClick={openScale}
                className="uppercase w-full lg:w-auto"
            >
                Porcijas
            </ButtonFilled>
        );
    };

    return (
        <DefaultForm
            onClick={handleSaveClick}
            hideSaveButton={scalePortions}
            loading={loading}
            footerMidButton={footerMidButton()}
        >
            <Input
                onChange={onNameChange}
                value={item.name}
                id="name"
                label="Nosaukums"
                disabled={disabledInputs}
            />
            <RecipeImages
                images={item.recipeImages ?? []}
                onChange={onImagesChange}
                disabled={disabledInputs}
            />
            <div className="flex flex-col sm:flex-row gap-4">
                <Input
                    onChange={onDurationChange}
                    value={item.duration}
                    id="duration"
                    label="Ilgums, min"
                    disabled={disabledInputs}
                />
                <Input
                    onChange={onPortionChange}
                    value={item.portion}
                    id="portion"
                    label="Porcijas"
                    disabled={disabledInputs}
                />
            </div>
            <TagSelect
                onTagChange={onTagChange}
                tags={item.recipeTags.map((rt) => rt.tag!)}
                disabled={disabledInputs}
            />
            <Suspense fallback={<div>Loading...</div>}>
                <TextEditor
                    label="Apraksts"
                    value={item.description}
                    onChange={onDescriptionChange}
                    disabled={disabledInputs}
                />
            </Suspense>
            <RecipeIngredientSelect
                onAmountChange={onAmountChange}
                onUomChange={onUomChange}
                onIngredientChange={onIngredientChange}
                recipeIngredients={item.recipeIngredients}
                scale={scaleValue}
                disabled={disabledInputs}
                scaleMode={scalePortions}
                defaultShowPrices={!scalePortions}
                onIngredientAmountChange={
                    scalePortions
                        ? (newAmount, originalAmount) => {
                              if (originalAmount > 0) {
                                  setScale((newAmount / originalAmount) * item.portion);
                              }
                          }
                        : undefined
                }
            />
            {extraActions()}
        </DefaultForm>
    );
};
