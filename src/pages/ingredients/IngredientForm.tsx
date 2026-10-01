import { DefaultForm } from "@components/form/DefaultForm";
import { Input } from "@components/input/Input";
import { Tag } from "@components/tag/Tag";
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
        if (loading) {
            return;
        }

        await action();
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
                            <Tag
                                key={recipe.id}
                                onClick={() =>
                                    navigate(
                                        routes.recipeEdit.url(recipe.id!)
                                    )
                                }
                            >
                                {recipe.name}
                            </Tag>
                        ))}
                    </div>
                </div>
            )}
        </DefaultForm>
    );
};
