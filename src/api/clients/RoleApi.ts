import { IPermission } from "@interfaces/IPermission";
import { IRole } from "@interfaces/IRole";
import { IMessageResponse } from "../ApiClient";
import { CrudClient } from "../CrudClient";
import { useApi } from "../useApi";

/** `role` - CRUD from the base class plus role/permission assignment. */
export class RoleApi extends CrudClient<IRole, IRole> {
    assignPermission = (roleId: number, permissionId: number | string) =>
        this.post<IMessageResponse>("/role-permission/assign", {
            roleId,
            permissionId,
        });

    /** The join row carries its own id - the API deletes by that, not by the permission. */
    removePermission = (permission: IPermission) =>
        this.post<IMessageResponse>("/role-permission/remove", {
            ...permission,
            id: permission.rolePermissionId,
        });
}

export const useRoleApi = () => useApi({ endpoint: "role", client: RoleApi });
