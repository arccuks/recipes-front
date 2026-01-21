import { createContext, useContext } from "react";
import { ILoginResponse } from "../interfaces/ILoginResponse";

export interface AuthContextType {
    isAuthenticated: boolean;
    login: (loginResponse: ILoginResponse) => void;
    logout: () => void;
    checkTokenExpiration: () => void;
    refreshAuthToken: () => Promise<void>;
    permissions: string[];
    roles: string[];
    username: string;
    startOAuthFlow: (redirectAfterLogin?: string) => void;
}

export const AuthContext = createContext<AuthContextType>({
    isAuthenticated: false,
    login: () => {},
    logout: () => {},
    checkTokenExpiration: () => null,
    refreshAuthToken: async () => {},
    permissions: [],
    roles: [],
    username: "",
    startOAuthFlow: () => {},
});

export const useAuth = () => {
    return useContext(AuthContext);
};
