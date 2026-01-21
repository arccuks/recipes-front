import { JSX, useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../auth/AuthContext";
import { routes } from "../constants/routes";
import { useAccessPermissions } from "../hooks/useAccessPermissions";

export const PrivateRoute = ({
    element,
    fallback = <Navigate to={routes.login.url} />,
    protectionRole,
}: {
    element: JSX.Element;
    fallback?: JSX.Element;
    protectionRole?: string;
}) => {
    const { isAuthenticated } = useAuth();
    const { userHasRole } = useAccessPermissions();

    let hasAccess = true;

    if (protectionRole) {
        hasAccess = userHasRole(protectionRole);
    }

    const firstRenderRef = useRef(true);

    useEffect(() => {
        if (!firstRenderRef.current) return;
        firstRenderRef.current = false;

        if (!isAuthenticated || !hasAccess) {
            toast.error("Nav pietiekamu tiesību");
        }
    }, [isAuthenticated, hasAccess]);

    return isAuthenticated && hasAccess ? element : fallback;
};
