import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IRole } from "../../interfaces/IRole";
import { RoleForm } from "./RoleForm";

export interface IRolesAdd {}

const RolesAdd = () => {
    const { item, create, setItem, loading } = useApi<IRole, IRole>({
        endpoint: "role",
    });

    useEffect(() => {
        setItem({ name: "", code: "" } as IRole);
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <RoleForm
            item={item}
            action={create}
            setItem={setItem}
            loading={loading}
            header={routes.roleAdd.name}
        />
    );
};

export default RolesAdd;
