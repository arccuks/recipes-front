import { useNavigate } from "react-router-dom";
import { DefaultForm } from "../../components/form/DefaultForm";
import { Input } from "../../components/input/Input";
import { routes } from "../../constants/routes";
import { IForm } from "../../interfaces/IForm";
import { IRole } from "../../interfaces/IRole";

export const RoleForm = ({ item, header, setItem, action }: IForm<IRole>) => {
    const navigate = useNavigate();

    const onRoleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, name: event.target.value });
    };

    const onCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, code: event.target.value });
    };

    const handleSaveClick = async () => {
        const success = await action();
        if (success) {
            navigate(routes.role.url);
        }
    };

    return (
        <DefaultForm onClick={handleSaveClick} header={header}>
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
