import { ButtonOutlined } from "@components/buttons/ButtonOutlined";
import { useRecipeChecklist } from "@hooks/useRecipeChecklist";
import { IRecipeIngredient } from "@interfaces/IRecipeIngredient";
import { Classname } from "../../../utils/Classname";

export interface IRecipeChecklist {
    recipeId: string | number;
    recipeIngredients: IRecipeIngredient[];
    scale: number;
}

const formatAmount = (amount: number) =>
    amount.toLocaleString("lv-LV", { maximumFractionDigits: 2 });

export const RecipeChecklist = ({
    recipeId,
    recipeIngredients,
    scale,
}: IRecipeChecklist) => {
    const { checkedIds, toggle, reset } = useRecipeChecklist(recipeId);

    const checkedCount = recipeIngredients.filter((recipeIngredient) =>
        checkedIds.includes(recipeIngredient.ingredientId),
    ).length;

    return (
        <section className="flex flex-col gap-1">
            <div className="flex items-center gap-3 min-h-9">
                <h3 className="font-semibold text-(--color-text-primary)">
                    Sastāvdaļas
                </h3>
                <span className="text-sm tabular-nums text-(--color-text-secondary)">
                    {checkedCount} / {recipeIngredients.length}
                </span>
                {checkedCount > 0 && (
                    <ButtonOutlined
                        size="xs"
                        className="ml-auto"
                        onClick={reset}
                        tooltip={{ tooltip: "Noņemt visas atzīmes" }}
                    >
                        Notīrīt
                    </ButtonOutlined>
                )}
            </div>
            <ul className="flex flex-col divide-y divide-(--color-border)">
                {recipeIngredients.map((recipeIngredient) => {
                    const checked = checkedIds.includes(
                        recipeIngredient.ingredientId,
                    );
                    const rowClassname = new Classname(
                        "flex items-center gap-3 min-h-11 py-2 cursor-pointer select-none transition-opacity",
                    ).add("opacity-40 line-through", checked).classname;

                    return (
                        <li key={recipeIngredient.ingredientId}>
                            <label className={rowClassname}>
                                <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() =>
                                        toggle(recipeIngredient.ingredientId)
                                    }
                                    className="size-5 shrink-0 cursor-pointer accent-(--color-accent)"
                                />
                                <span className="grow text-(--color-text-primary)">
                                    {recipeIngredient.ingredient?.name}
                                </span>
                                {recipeIngredient.amount > 0 && (
                                    <span className="whitespace-nowrap tabular-nums text-(--color-text-secondary)">
                                        {formatAmount(
                                            recipeIngredient.amount * scale,
                                        )}{" "}
                                        {recipeIngredient.uom}
                                    </span>
                                )}
                            </label>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};
