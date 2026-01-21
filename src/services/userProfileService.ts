import { useApi2 } from '../hooks/useApi2';
import {
    IUserProfile,
    IUpdateProfileRequest,
    IChangePasswordRequest,
    IProfileUpdateResponse
} from '../interfaces/IUserProfile';

// User Profile Hooks - Using useApi2 for consistent authentication
export const useUserProfileApi = () => {
    const profileApi = useApi2<void, IUserProfile>({ endpoint: 'profile' });
    const profileUpdateApi = useApi2<IUpdateProfileRequest, IProfileUpdateResponse>({ endpoint: 'profile' });
    const passwordApi = useApi2<IChangePasswordRequest, { message: string }>({ endpoint: 'profile/password' });

    return {
        getUserProfile: profileApi.get,
        updateUserProfile: profileUpdateApi.put,
        changePassword: passwordApi.put,
    };
};