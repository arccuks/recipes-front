import { Close } from "@carbon/icons-react";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { DefaultForm } from "@components/form/DefaultForm";
import { Label } from "@components/label/Label";
import { RoleSelect } from "@components/selects/RoleSelect";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useUserApi } from "@api";
import { IRole } from "../../interfaces/IRole";

export interface IUserRoleAssign {
    userId: string;
    roleId: number;
}

export const UserRoles = () => {
    const { id } = useParams();
    const [role, setRole] = useState<IRole | undefined>(undefined);

    const { item, find, assignRole, removeRole, loading } = useUserApi();

    const handleUserRoleAdd = async () => {
        if (!id || !role?.name) {
            return;
        }

        const result = await assignRole(id, role.id);
        if (!result) return;

        find(id);
        toast.success(result.message);
        setRole(undefined);
    };

    const handleUserRoleDelete = async (userRole: IRole) => {
        const result = await removeRole(userRole);
        if (!result) return;

        find(id);
        toast.success(result.message);
    };

    useEffect(() => {
        find(id);
    }, [find, id]);

    return (
        <DefaultForm loading={loading}>
            {!item?.roles?.length && <span>Nav datu</span>}
            {!!item?.roles?.length && (
                <div>
                    <Label label="Esošās lomas" />
                    <div className="flex gap-2">
                        {item?.roles.map((role) => (
                            <span className="flex" key={`role-${role.code}`}>
                                <span className="border rounded-sm border-slate-500 bg-slate-300 pl-2 pr-1 py-1 text-xs border-r-0 rounded-r-none">
                                    {role.name}
                                </span>
                                <Close
                                    onClick={() => handleUserRoleDelete(role)}
                                    size={16}
                                    className="border rounded-sm border-slate-500 bg-slate-300 h-auto w-auto px-1 border-l-0 rounded-l-none cursor-pointer hover:bg-[#FFBDAD] hover:text-[#DE350B]"
                                />
                            </span>
                        ))}
                    </div>
                </div>
            )}
            <div className="flex gap-2">
                <RoleSelect
                    onChange={(data) => {
                        setRole(data?.original);
                    }}
                    filter={(value) =>
                        !item?.roles?.find(
                            (dataItem) => dataItem.id === value?.value,
                        )
                    }
                    value={role}
                />
                <span className="mt-auto">
                    <ButtonFilled
                        onClick={handleUserRoleAdd}
                        disabled={!role}
                        loading={loading}
                    >
                        Pievienot
                    </ButtonFilled>
                </span>
            </div>
        </DefaultForm>
    );
};
