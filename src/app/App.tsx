import { TooltipWrapper } from "@components/tooltip/TooltipWrapper";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "../auth/AuthProvider";
import { AppRoles } from "../constants/AppRoles";
import { LoadingOverlayProvider } from "../hooks/overlay/LoadingOverlayProvider";
import { LoadingOverlay } from "../pages/testing/LoadingOverlay";
import { ProtectedOutlet } from "../routes/ProtectedOutlet";
import {
    adminRoutes,
    IRouteEntry,
    protectedRoutes,
    publicRoutes,
} from "../routes/routeTable";

const toRoute = ({ path, element }: IRouteEntry) => (
    <Route key={path} path={path} element={element} />
);

const App = () => {
    return (
        <LoadingOverlayProvider>
            <AuthProvider>
                <Routes>
                    {publicRoutes.map(toRoute)}

                    <Route element={<ProtectedOutlet />}>
                        {protectedRoutes.map(toRoute)}
                    </Route>

                    <Route element={<ProtectedOutlet role={AppRoles.Admin} />}>
                        {adminRoutes.map(toRoute)}
                    </Route>
                </Routes>
                <ToastContainer theme="dark" />
                <TooltipWrapper />
                <LoadingOverlay />
            </AuthProvider>
        </LoadingOverlayProvider>
    );
};

export default App;
