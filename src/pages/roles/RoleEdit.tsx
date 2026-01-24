import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IRole } from "../../interfaces/IRole";
import { RoleForm } from "./RoleForm";

export const RoleEdit = () => {
    const { item, update, setItem, post } = useApi<IRole, IRole>({
        endpoint: "role",
    });
    const { id } = useParams();

    useEffect(() => {
        post({ id: Number(id) } as IRole);
    }, [post, id]);

    if (!item) {
        return null;
    }

    return (
        <RoleForm
            item={item}
            action={update}
            setItem={setItem}
            header={routes.roleEdit.name}
        />
    );
};
