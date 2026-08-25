import { IRole } from "@interfaces/IRole";
import { IUser } from "@interfaces/IUser";
import { IMessageResponse } from "../ApiClient";
import { CrudClient } from "../CrudClient";
import { useApi } from "../useApi";

/** `user` - CRUD from the base class plus the endpoints that hang off other roots. */
export class UserApi extends CrudClient<IUser, IUser> {
    /** `POST /api/auth/unblock` - clears the failed login counter. */
    unblock = (user: IUser) =>
        this.post<IMessageResponse>("/auth/unblock", user);

    changePassword = (user: IUser, password: string) =>
        this.put<IMessageResponse>(`${user.id}/password`, { password });

    assignRole = (userId: string | number, roleId: number) =>
        this.post<IMessageResponse>("/user-role/assign", { userId, roleId });

    /** The join row carries its own id - the API deletes by that, not by the role. */
    removeRole = (role: IRole) =>
        this.post<IMessageResponse>("/user-role/remove", {
            ...role,
            id: role.userRoleId,
        });
}

export const useUserApi = () => useApi({ endpoint: "user", client: UserApi });
