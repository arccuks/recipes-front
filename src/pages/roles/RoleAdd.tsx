import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { useCreateAction } from "@hooks/useSaveAction";
import { IRole } from "../../interfaces/IRole";
import { RoleForm } from "./RoleForm";

export interface IRolesAdd {}

const RolesAdd = () => {
    const role = useApi<IRole, IRole>({ endpoint: "role" });
    const { item, setItem, loading } = role;
    const save = useCreateAction(role, routes.roleEdit.url, routes.role.url);

    useEffect(() => {
        setItem({ name: "", code: "" } as IRole);
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <RoleForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.roleAdd.name}
        />
    );
};

export default RolesAdd;
