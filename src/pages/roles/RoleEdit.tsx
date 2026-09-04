import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useRoleApi } from "@api";
import { RoleForm } from "./RoleForm";

export const RoleEdit = () => {
    const { item, update, setItem, find, loading } = useRoleApi();
    const { id } = useParams();

    useEffect(() => {
        find(id);
    }, [find, id]);

    if (!item) {
        return null;
    }

    return (
        <RoleForm
            item={item}
            action={update}
            setItem={setItem}
            loading={loading}
            header={routes.roleEdit.name}
        />
    );
};
