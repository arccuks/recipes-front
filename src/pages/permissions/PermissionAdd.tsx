import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IPermission } from "../../interfaces/IPermission";
import { PermissionForm } from "./PermissionForm";

export interface IPermissionsAdd {}

const PermissionsAdd = () => {
    const { item, create, setItem, loading } = useApi<IPermission, IPermission>({
        endpoint: "permission",
    });

    useEffect(() => {
        setItem({ name: "", code: "" });
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <PermissionForm
            item={item}
            action={create}
            setItem={setItem}
            loading={loading}
            header={routes.permissionAdd.name}
        />
    );
};

export default PermissionsAdd;
