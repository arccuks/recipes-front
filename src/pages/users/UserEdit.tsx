import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useUserApi } from "@api";
import { UserForm } from "./UserForm";

const UserEdit = () => {
    const { item, update, setItem, find, loading } = useUserApi();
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
            action={update}
            setItem={setItem}
            loading={loading}
            header={routes.userEdit.name}
        />
    );
};

export default UserEdit;
