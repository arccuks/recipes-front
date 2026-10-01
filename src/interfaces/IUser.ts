import { IBaseModel } from "./IBaseModel";
import { IRole } from "./IRole";

export interface IUser extends IBaseModel {
    id: number;
    name: string;
    surname: string;
    username: string;
    password: string;
    email: string;
    loginAttempts: number;
    roles?: IRole[];
    lastActivity?: IUserLastActivity | null;
}

export interface IUserLastActivity {
    date: string;
    device: string | null;
}
