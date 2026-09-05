import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { useUpdateAction } from "@hooks/useSaveAction";
import { IPermission } from "../../interfaces/IPermission";
import { PermissionForm } from "./PermissionForm";

export interface IPermissionsEdit {
    id: string;
}

const PermissionEdit = () => {
    const permission = useApi<IPermission, IPermission>({
        endpoint: "permission",
    });
    const { item, setItem, find, loading } = permission;
    const save = useUpdateAction(permission, routes.permissions.url);
    const { id } = useParams();

    useEffect(() => {
        find(id);
    }, [find, id]);

    if (!item) {
        return null;
    }

    return (
        <PermissionForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.permissionEdit.name}
        />
    );
};

export default PermissionEdit;
