import { useNavigate } from "react-router-dom";
import { DefaultForm } from "../../components/form/DefaultForm";
import { Input } from "../../components/input/Input";
import { routes } from "../../constants/routes";
import { IForm } from "../../interfaces/IForm";
import { IUser } from "../../interfaces/IUser";

export const UserForm = ({ item, header, setItem, action }: IForm<IUser>) => {
    const navigate = useNavigate();

    const onUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, username: event.target.value });
    };

    const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, name: event.target.value });
    };

    const onSurnameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, surname: event.target.value });
    };

    const onPasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, password: event.target.value });
    };

    const onEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItem({ ...item, email: event.target.value });
    };

    const handleSaveClick = async () => {
        const success = await action();
        if (success) {
            navigate(routes.users.url);
        }
    };

    return (
        <DefaultForm onClick={handleSaveClick} header={header}>
            <Input
                onChange={onUsernameChange}
                value={item.username}
                label="Lietotājvārds"
                disabled={!!item.id}
            />
            <Input
                onChange={onPasswordChange}
                value={item.password}
                label="Parole"
                type="password"
                disabled={!!item.id}
            />
            <Input onChange={onNameChange} value={item.name} label="Vārds" />
            <Input
                onChange={onSurnameChange}
                value={item.surname}
                label="Uzvārds"
            />
            <Input onChange={onEmailChange} value={item.email} label="Epasts" />
        </DefaultForm>
    );
};
