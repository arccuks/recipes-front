import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { useCreateAction } from "@hooks/useSaveAction";
import { IPermission } from "../../interfaces/IPermission";
import { PermissionForm } from "./PermissionForm";

export interface IPermissionsAdd {}

const PermissionsAdd = () => {
    const permission = useApi<IPermission, IPermission>({
        endpoint: "permission",
    });
    const { item, setItem, loading } = permission;
    const save = useCreateAction(
        permission,
        routes.permissionEdit.url,
        routes.permissions.url,
    );

    useEffect(() => {
        setItem({ name: "", code: "" });
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <PermissionForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.permissionAdd.name}
        />
    );
};

export default PermissionsAdd;
