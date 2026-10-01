import { DefaultForm } from "@components/form/DefaultForm";
import { Input } from "@components/input/Input";
import { IForm } from "../../interfaces/IForm";
import { IUser } from "../../interfaces/IUser";

export const UserForm = ({ item, setItem, action, loading }: IForm<IUser>) => {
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
        if (loading) {
            return;
        }

        await action();
    };

    return (
        <DefaultForm onClick={handleSaveClick} loading={loading}>
            <Input
                onChange={onUsernameChange}
                value={item.username}
                label="Lietotājvārds"
                disabled={!!item.id}
            />
            {!item.id && (
                <Input
                    onChange={onPasswordChange}
                    value={item.password}
                    label="Parole"
                    type="password"
                />
            )}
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
