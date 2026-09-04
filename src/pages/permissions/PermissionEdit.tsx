import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IPermission } from "../../interfaces/IPermission";
import { PermissionForm } from "./PermissionForm";

export interface IPermissionsEdit {
    id: string;
}

const PermissionEdit = () => {
    const { item, update, setItem, find, loading } = useApi<IPermission, IPermission>({
        endpoint: "permission",
    });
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
            action={update}
            setItem={setItem}
            loading={loading}
            header={routes.permissionEdit.name}
        />
    );
};

export default PermissionEdit;
