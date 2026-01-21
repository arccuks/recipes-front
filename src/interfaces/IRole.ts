import { IBaseModel } from "./IBaseModel";
import { IPermission } from "./IPermission";

export interface IRole extends IBaseModel {
    id: number;
    name: string;
    code: string;

    userRoleId?: number;
    permissions?: IPermission[];
}
