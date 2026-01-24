import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IPermission } from "../../interfaces/IPermission";
import { PermissionForm } from "./PermissionForm";

export interface IPermissionsEdit {
    id: string;
}

const PermissionEdit = () => {
    const { item, update, setItem, post } = useApi<IPermission, IPermission>({
        endpoint: "permission",
    });
    const { id } = useParams();

    useEffect(() => {
        post({ id } as IPermission);
    }, [post, id]);

    if (!item) {
        return null;
    }

    return (
        <PermissionForm
            item={item}
            action={update}
            setItem={setItem}
            header={routes.permissionEdit.name}
        />
    );
};

export default PermissionEdit;
