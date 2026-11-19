import { jwtDecode } from "jwt-decode";
import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ApiMessages } from "@constants/ApiMessages";
import { REFRESH_TOKEN_KEY, TOKEN_KEY } from "../constants/Keys";
import { routes } from "../constants/routes";
import { useAuthApi } from "@api";
import { ILoginResponse } from "../interfaces/ILoginResponse";
import { getDeviceId } from "../utils/DeviceId";
import { GenerateTime } from "../utils/GenerateTime";
import { AuthContext } from "./AuthContext";

export interface IToken {
    username: string;
    nameid: string;
    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?:
        | string
        | string[];
    permissions?: string | string[];
    roles?: string[];
    exp: number;
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const { refresh, logout: endSession } = useAuthApi();

    const [isAuthenticated, setIsAuthenticated] = useState(
        () => !!localStorage.getItem(TOKEN_KEY),
    );

    const getPermissionsFromToken = useCallback((loginToken?: string) => {
        const token = loginToken || localStorage.getItem(TOKEN_KEY); // Retrieve from storage
        if (!token) return [];

        try {
            const decoded = jwtDecode<IToken>(token);
            return Array.isArray(decoded.permissions)
                ? decoded.permissions
                : decoded.permissions
                  ? [decoded.permissions]
                  : [];
        } catch {
            return [];
        }
    }, []);

    const getUserRoles = useCallback((loginToken?: string) => {
        const token = loginToken || localStorage.getItem(TOKEN_KEY); // Retrieve from storage
        if (!token) return [];

        try {
            const decoded = jwtDecode<IToken>(token);
            const roles = decoded.roles;
            return Array.isArray(roles) ? roles : roles ? [roles] : [];
        } catch {
            return [];
        }
    }, []);

    const getUsername = useCallback((loginToken?: string) => {
        const token = loginToken || localStorage.getItem(TOKEN_KEY); // Retrieve from storage
        if (!token) return "";

        try {
            const decoded = jwtDecode<IToken>(token);

            return decoded.username;
        } catch {
            return "";
        }
    }, []);

    const [username, setUsername] = useState(getUsername());

    const [permissions, setPermissions] = useState<string[]>(
        getPermissionsFromToken(),
    );
    const [roles, setRoles] = useState<string[]>(getUserRoles());

    const navigate = useNavigate();

    const updateTokens = useCallback(
        ({ token, refreshToken }: ILoginResponse) => {
            setPermissions(getPermissionsFromToken(token));
            setRoles(getUserRoles(token));
            setUsername(getUsername(token));

            if (token) {
                localStorage.setItem(TOKEN_KEY, token);
            }
            if (refreshToken) {
                localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
            }
        },
        [getPermissionsFromToken, getUserRoles, getUsername],
    );

    const clearData = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
        setPermissions([]);
        setRoles([]);
        setUsername("");
        setIsAuthenticated(false);
    }, []);

    const login = useCallback(
        (loginResponse: ILoginResponse) => {
            updateTokens(loginResponse);
            setIsAuthenticated(true);
        },
        [updateTokens],
    );

    const logout = useCallback(() => {
        endSession(localStorage.getItem(REFRESH_TOKEN_KEY));

        navigate(routes.login.url);
        clearData();
    }, [navigate, endSession, clearData]);

    // Single flight: the mount check, the interval and every API call that finds an
    // expired token all share one refresh instead of each hitting the server (and
    // each toasting "session expired") on their own.
    const refreshInFlight = useRef<Promise<void> | null>(null);

    const refreshAuthToken = useCallback(() => {
        if (!refreshInFlight.current) {
            refreshInFlight.current = (async () => {
                const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
                const response = refreshToken
                    ? await refresh(refreshToken)
                    : undefined;

                if (!response?.token) {
                    toast.error(ApiMessages.expired, {
                        toastId: ApiMessages.expired,
                    });
                    logout();
                    throw new Error("Session expired");
                }

                updateTokens(response);
            })().finally(() => {
                refreshInFlight.current = null;
            });
        }

        return refreshInFlight.current;
    }, [refresh, updateTokens, logout]);

    const checkTokenExpiration = useCallback(async () => {
        const token = localStorage.getItem(TOKEN_KEY);
        if (!token) return;

        try {
            const decodedToken: { exp: number } = jwtDecode(token);
            const currentTime = GenerateTime.Milliseconds(
                Date.now(),
            ).InSeconds();

            if (decodedToken.exp < currentTime) {
                await refreshAuthToken();
            } else if (
                decodedToken.exp - currentTime <=
                GenerateTime.Minutes(0).Seconds(30).InSeconds()
            ) {
                if (isAuthenticated) {
                    await refreshAuthToken();
                }
            }
        } catch {
            logout();
        }
    }, [refreshAuthToken, logout, isAuthenticated]);

    const startOAuthFlow = useCallback((redirectAfterLogin?: string) => {
        const apiBaseUrl =
            import.meta.env.VITE_API_BASE_URL || "http://localhost:3010";
        const loginUrl = new URL(`${apiBaseUrl}/api/oauth/login`);
        loginUrl.searchParams.set("deviceId", getDeviceId());
        if (redirectAfterLogin) {
            loginUrl.searchParams.set("redirect", redirectAfterLogin);
        }
        window.location.href = loginUrl.toString();
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            const timeoutId = setTimeout(() => {
                checkTokenExpiration();
            }, 0);
            return () => clearTimeout(timeoutId);
        }
    }, [isAuthenticated, checkTokenExpiration]);

    useEffect(() => {
        const intervalId = setInterval(
            checkTokenExpiration,
            GenerateTime.Minutes(1).InMilliseconds(),
        );
        return () => clearInterval(intervalId);
    }, [checkTokenExpiration]);

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                login,
                logout,
                checkTokenExpiration,
                refreshAuthToken,
                startOAuthFlow,
                permissions,
                roles,
                username,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
