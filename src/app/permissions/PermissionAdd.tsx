import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IPermission } from "../../interfaces/IPermission";
import { PermissionForm } from "./PermissionForm";

export interface IPermissionsAdd {}

const PermissionsAdd = () => {
    const { item, create, setItem } = useApi<IPermission, IPermission>({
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
            header={routes.permissionAdd.name}
        />
    );
};

export default PermissionsAdd;
