import {
    IChangePasswordRequest,
    IProfileUpdateResponse,
    IUpdateProfileRequest,
    IUserProfile,
} from "@interfaces/IUserProfile";
import { ApiClient, IMessageResponse } from "../ApiClient";
import { useApi } from "../useApi";

/** `profile` - the signed in user, which is a REST resource rather than a CRUD one. */
export class ProfileApi extends ApiClient {
    load = () => this.get<IUserProfile>();

    save = (updates: IUpdateProfileRequest) =>
        this.put<IProfileUpdateResponse>(undefined, updates);

    changePassword = (form: IChangePasswordRequest) =>
        this.put<IMessageResponse>("password", form);
}

export const useProfileApi = () =>
    useApi({ endpoint: "profile", client: ProfileApi });
