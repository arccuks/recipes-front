import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useUserApi } from "@api";
import { useUpdateAction } from "@hooks/useSaveAction";
import { UserForm } from "./UserForm";

const UserEdit = () => {
    const user = useUserApi();
    const { item, setItem, find, loading } = user;
    const save = useUpdateAction(user, routes.users.url);
    const { id } = useParams();

    useEffect(() => {
        find(id);
    }, [find, id]);

    if (!item) {
        return null;
    }

    return (
        <UserForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.userEdit.name}
        />
    );
};

export default UserEdit;
