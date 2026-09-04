import { DefaultForm } from "@components/form/DefaultForm";
import { Input } from "@components/input/Input";
import { useNavigate } from "react-router-dom";
import { routes } from "../../constants/routes";
import { IForm } from "../../interfaces/IForm";
import { IIngredient } from "../../interfaces/IIngredient";

export const IngredientForm = ({
    item,
    setItem,
    action,
    loading,
}: IForm<IIngredient>) => {
    const navigate = useNavigate();

    const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, name: event.target.value });
    };

    const handleSaveClick = async () => {
        const success = await action();
        if (success) {
            navigate(routes.ingredients.url);
        }
    };

    return (
        <DefaultForm onClick={handleSaveClick} loading={loading}>
            <Input
                onChange={onNameChange}
                value={item.name}
                id="name"
                label="Nosaukums"
                onEnter={handleSaveClick}
            />
            {item.recipes && item.recipes.length > 0 && (
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-(--color-text-secondary)">
                        Saistītās receptes
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {item.recipes.map((recipe) => (
                            <span
                                key={recipe.id}
                                className="inline-flex items-center cursor-pointer rounded-full border-2 border-blue-500/40 bg-blue-500/20 px-2.5 py-1 text-xs font-medium text-blue-300 transition-all hover:bg-blue-500/30 hover:scale-105"
                                onClick={() =>
                                    navigate(
                                        routes.recipeEdit.url(recipe.id!)
                                    )
                                }
                            >
                                {recipe.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </DefaultForm>
    );
};
