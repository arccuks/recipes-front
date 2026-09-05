import { DefaultForm } from "@components/form/DefaultForm";
import { Input } from "@components/input/Input";
import { IForm } from "../../interfaces/IForm";
import { IRole } from "../../interfaces/IRole";

export const RoleForm = ({ item, setItem, action, loading }: IForm<IRole>) => {
    const onRoleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, name: event.target.value });
    };

    const onCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, code: event.target.value });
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
                onChange={onRoleNameChange}
                value={item.name}
                label="Nosaukums"
            />
            <Input
                onChange={onCodeChange}
                value={item.code}
                label="Kods"
                disabled={!!item.id}
            />
        </DefaultForm>
    );
};
