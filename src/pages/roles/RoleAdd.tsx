import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IRole } from "../../interfaces/IRole";
import { RoleForm } from "./RoleForm";

export interface IRolesAdd {}

const RolesAdd = () => {
    const { item, create, setItem } = useApi<IRole, IRole>({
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
            header={routes.roleAdd.name}
        />
    );
};

export default RolesAdd;
