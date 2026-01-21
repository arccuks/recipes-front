export interface IUserProfile {
    id: number;
    username: string;
    name: string;
    surname: string;
    email: string;
    roles: string[];
    oauthProvider?: string | null;
}

export interface IUpdateProfileRequest {
    name?: string;
    surname?: string;
    email?: string;
}

export interface IChangePasswordRequest {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export interface IProfileUpdateResponse {
    message: string;
    user: IUserProfile;
}