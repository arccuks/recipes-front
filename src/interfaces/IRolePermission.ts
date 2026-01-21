import { IBaseModel } from "./IBaseModel";
import { IPermission } from "./IPermission";
import { IRole } from "./IRole";

export interface IRolePermission extends IBaseModel {
    permissionId: string;
    permission: IPermission;
    roleId: string;
    role: IRole;
}
