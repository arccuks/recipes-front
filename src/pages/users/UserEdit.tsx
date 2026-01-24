import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IUser } from "../../interfaces/IUser";
import { UserForm } from "./UserForm";

const UserEdit = () => {
    const { item, update, setItem, post } = useApi<IUser, IUser>({
        endpoint: "user",
    });
    const { id } = useParams();

    useEffect(() => {
        post({ id: Number(id) } as IUser);
    }, [post, id]);

    if (!item) {
        return null;
    }

    return (
        <UserForm
            item={item}
            action={update}
            setItem={setItem}
            header={routes.userEdit.name}
        />
    );
};

export default UserEdit;
