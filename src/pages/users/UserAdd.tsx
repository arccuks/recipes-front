import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useUserApi } from "@api";
import { IUser } from "../../interfaces/IUser";
import { UserForm } from "./UserForm";

export interface IUsersAdd {}

const UsersAdd = () => {
    const { item, create, setItem, loading } = useUserApi();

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
            action={create}
            setItem={setItem}
            loading={loading}
            header={routes.userAdd.name}
        />
    );
};

export default UsersAdd;
