import { useNavigate } from "react-router-dom";
import { DefaultForm } from "../../components/form/DefaultForm";
import { Input } from "../../components/input/Input";
import { routes } from "../../constants/routes";
import { IForm } from "../../interfaces/IForm";
import { IPermission } from "../../interfaces/IPermission";

export const PermissionForm = ({
    item,
    header,
    setItem,
    action,
}: IForm<IPermission>) => {
    const navigate = useNavigate();

    const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, name: event.target.value });
    };

    const onCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, code: event.target.value });
    };

    const handleSaveClick = async () => {
        const success = await action();
        if (success) {
            navigate(routes.permissions.url);
        }
    };

    return (
        <DefaultForm onClick={handleSaveClick} header={header}>
            <Input
                onChange={onNameChange}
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
