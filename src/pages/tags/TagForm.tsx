import { DefaultForm } from "@components/form/DefaultForm";
import { Input } from "@components/input/Input";
import { useNavigate } from "react-router-dom";
import { routes } from "../../constants/routes";
import { IForm } from "../../interfaces/IForm";
import { ITag } from "../../interfaces/ITag";

export const TagForm = ({ item, setItem, action, loading }: IForm<ITag>) => {
    const navigate = useNavigate();

    const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, name: event.target.value });
    };

    const handleSaveClick = async () => {
        const success = await action();
        if (success) {
            navigate(routes.tags.url);
        }
    };

    return (
        <DefaultForm onClick={handleSaveClick} loading={loading}>
            <Input
                onChange={onNameChange}
                value={item.name}
                label="Nosaukums"
                onEnter={handleSaveClick}
            />
        </DefaultForm>
    );
};
