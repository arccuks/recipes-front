import { Outlet } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";

/**
 * Guard for a whole route section. Used as the `element` of a pathless layout
 * route so authentication (and optionally a role) is declared once per group
 * instead of on every leaf route.
 */
export const ProtectedOutlet = ({ role }: { role?: string }) => (
    <PrivateRoute element={<Outlet />} protectionRole={role} />
);
