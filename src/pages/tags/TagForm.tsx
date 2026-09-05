import { DefaultForm } from "@components/form/DefaultForm";
import { Input } from "@components/input/Input";
import { IForm } from "../../interfaces/IForm";
import { ITag } from "../../interfaces/ITag";

export const TagForm = ({ item, setItem, action, loading }: IForm<ITag>) => {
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
                label="Nosaukums"
                onEnter={handleSaveClick}
            />
        </DefaultForm>
    );
};
