import { IRefreshQueryModel } from "./IRefreshQueryModel";

export interface ILoginResponse extends IRefreshQueryModel {
    token: string;
}
