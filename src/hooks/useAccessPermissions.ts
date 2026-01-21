import { useAuth } from "../auth/AuthContext";

export const useAccessPermissions = () => {
    const { permissions, roles } = useAuth();

    const userHasPermission = (permission?: string) => {
        if (!permission) {
            return false;
        }

        return permissions.includes(permission);
    };

    const userHasRole = (role?: string) => {
        if (!role) {
            return false;
        }
        return roles.includes(role);
    };

    return { userHasPermission, userHasRole };
};
