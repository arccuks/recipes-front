import { Close } from "@carbon/icons-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ButtonFilled } from "../../components/buttons/ButtonFilled";
import { DefaultForm } from "../../components/form/DefaultForm";
import { Label } from "../../components/label/Label";
import { PermissionSelect } from "../../components/selects/PermissionSelect";
import { routes } from "../../constants/routes";
import { IResponse, useApi } from "../../hooks/useApi";
import { useRequestBuilder } from "../../hooks/useRequestBuilder";
import { IBaseModel } from "../../interfaces/IBaseModel";
import { IPermission } from "../../interfaces/IPermission";
import { IRole } from "../../interfaces/IRole";

export const RolePermissions = () => {
    const { id } = useParams();
    const [permission, setPermission] = useState<IPermission | undefined>(
        undefined
    );

    const { item, post: getRole } = useApi<IRole, IBaseModel>({
        endpoint: `role/${id}`,
    });

    const { post, isErrorResponse } = useRequestBuilder();

    const handleUserRoleAdd = async () => {
        if (!id || !permission?.id) {
            return;
        }

        const userRole = {
            roleId: Number(id),
            permissionId: permission.id,
        };

        const result = await post<IResponse>({
            body: JSON.stringify(userRole),
            url: `role-permission/assign`,
        });

        if (!result) {
            toast.error("Notika neparedzēta kļūda!");
            return;
        }

        if (isErrorResponse(result)) {
            toast.error(result.message);
            return;
        }

        getRole();
        toast.success(result.message);
        setPermission(undefined);
    };

    const handleRolePermissionDelete = async (permission: IPermission) => {
        permission.id = permission.rolePermissionId!;
        const result = await post<IResponse>({
            body: JSON.stringify(permission),
            url: `role-permission/remove`,
        });

        if (!result) {
            toast.error("Notika neparedzēta kļūda!");
            return;
        }

        if (isErrorResponse(result)) {
            toast.error(result.message);
            return;
        }

        getRole();
        toast.success(result.message);
    };

    useEffect(() => {
        getRole();
    }, [getRole]);

    return (
        <DefaultForm header={`${routes.rolePermissions.name} - ${item?.name}`}>
            {!item?.permissions?.length && <span>Nav datu</span>}
            {!!item?.permissions?.length && (
                <div>
                    <Label label="Esošās tiesības" />
                    <div className="flex gap-2">
                        {item?.permissions.map((permission) => (
                            <span
                                className="flex"
                                key={`permission-${permission.id}`}
                            >
                                <span className="border rounded-sm border-slate-500 bg-slate-300 pl-2 pr-1 py-1 text-xs border-r-0 rounded-r-none">
                                    {permission.name}
                                </span>
                                <Close
                                    onClick={() =>
                                        handleRolePermissionDelete(permission)
                                    }
                                    size={16}
                                    className="border rounded-sm border-slate-500 bg-slate-300 h-auto w-auto px-1 border-l-0 rounded-l-none cursor-pointer hover:bg-[#FFBDAD] hover:text-[#DE350B]"
                                />
                            </span>
                        ))}
                    </div>
                </div>
            )}
            <div className="flex gap-2">
                <PermissionSelect
                    onChange={(data) => {
                        setPermission(data?.original);
                    }}
                    filter={(value) =>
                        !item?.permissions?.find(
                            (dataItem) => dataItem.name === value?.label
                        )
                    }
                    value={permission}
                />
                <span className="mt-auto">
                    <ButtonFilled
                        onClick={handleUserRoleAdd}
                        disabled={!permission}
                    >
                        Pievienot
                    </ButtonFilled>
                </span>
            </div>
        </DefaultForm>
    );
};
