import { Close } from "@carbon/icons-react";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { DefaultForm } from "@components/form/DefaultForm";
import { Label } from "@components/label/Label";
import { PermissionSelect } from "@components/selects/PermissionSelect";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useRoleApi } from "@api";
import { IPermission } from "../../interfaces/IPermission";

export const RolePermissions = () => {
    const { id } = useParams();
    const [permission, setPermission] = useState<IPermission | undefined>(
        undefined,
    );

    const { item, find, assignPermission, removePermission, loading } =
        useRoleApi();

    const handleRolePermissionAdd = async () => {
        if (!id || !permission?.id) {
            return;
        }

        const result = await assignPermission(Number(id), permission.id);
        if (!result) return;

        find(id);
        toast.success(result.message);
        setPermission(undefined);
    };

    const handleRolePermissionDelete = async (permission: IPermission) => {
        const result = await removePermission(permission);
        if (!result) return;

        find(id);
        toast.success(result.message);
    };

    useEffect(() => {
        find(id);
    }, [find, id]);

    return (
        <DefaultForm loading={loading}>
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
                            (dataItem) => dataItem.name === value?.label,
                        )
                    }
                    value={permission}
                />
                <span className="mt-auto">
                    <ButtonFilled
                        onClick={handleRolePermissionAdd}
                        disabled={!permission}
                        loading={loading}
                    >
                        Pievienot
                    </ButtonFilled>
                </span>
            </div>
        </DefaultForm>
    );
};
