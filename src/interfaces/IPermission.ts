import { IBaseModel } from "./IBaseModel";

export interface IPermission extends IBaseModel {
    name: string;
    code: string;

    rolePermissionId?: number;
}
