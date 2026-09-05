import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useRoleApi } from "@api";
import { useUpdateAction } from "@hooks/useSaveAction";
import { RoleForm } from "./RoleForm";

export const RoleEdit = () => {
    const role = useRoleApi();
    const { item, setItem, find, loading } = role;
    const save = useUpdateAction(role, routes.role.url);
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
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.roleEdit.name}
        />
    );
};
