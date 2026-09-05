import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useUserApi } from "@api";
import { useCreateAction } from "@hooks/useSaveAction";
import { IUser } from "../../interfaces/IUser";
import { UserForm } from "./UserForm";

export interface IUsersAdd {}

const UsersAdd = () => {
    const user = useUserApi();
    const { item, setItem, loading } = user;
    const save = useCreateAction(user, routes.userEdit.url, routes.users.url);

    useEffect(() => {
        setItem({
            username: "",
            email: "",
            password: "",
            name: "",
            surname: "",
        } as IUser);
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <UserForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.userAdd.name}
        />
    );
};

export default UsersAdd;
