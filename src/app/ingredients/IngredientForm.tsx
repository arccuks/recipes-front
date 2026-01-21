import { useNavigate } from "react-router-dom";
import { DefaultForm } from "../../components/form/DefaultForm";
import { Input } from "../../components/input/Input";
import { routes } from "../../constants/routes";
import { IForm } from "../../interfaces/IForm";
import { IIngredient } from "../../interfaces/IIngredient";

export const IngredientForm = ({
    item,
    header,
    setItem,
    action,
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
        <DefaultForm
            onClick={handleSaveClick}
            header={`${header} - ${item.name}`}
        >
            <Input
                onChange={onNameChange}
                value={item.name}
                id="name"
                label="Nosaukums"
                onEnter={handleSaveClick}
            />
        </DefaultForm>
    );
};
