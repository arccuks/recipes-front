import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "../auth/AuthProvider";
import { TooltipWrapper } from "../components/tooltip/TooltipWrapper";
import { AppRoles } from "../constants/AppRoles";
import { routes } from "../constants/routes";
import { LoadingOverlayProvider } from "../overlay/LoadingOverlayProvider";
import { PrivateRoute } from "../routes/PrivateRoute";
import IngredientsAdd from "./ingredients/IngredientAdd";
import IngredientEdit from "./ingredients/IngredientEdit";
import Ingredients from "./ingredients/Ingredients";
import LoginAttempts from "./login-attempts/LoginAttempts";
import { Login } from "./login/Login";
import { OAuthProcessor } from "./login/OAuthProcessor";
import PermissionAdd from "./permissions/PermissionAdd";
import PermissionEdit from "./permissions/PermissionEdit";
import Permissions from "./permissions/Permissions";
import Recipes from "./recipes/Recipes";
import RecipesAdd from "./recipes/RecipesAdd";
import RecipesEdit from "./recipes/RecipesEdit";
import RecipesScale from "./recipes/RecipesScale";
import RoleAdd from "./roles/RoleAdd";
import { RoleEdit } from "./roles/RoleEdit";
import { RolePermissions } from "./roles/RolePermissions";
import Roles from "./roles/Roles";
import TagsAdd from "./tags/TagAdd";
import TagEdit from "./tags/TagEdit";
import Tags from "./tags/Tags";
import { LoadingOverlay } from "./testing/LoadingOverlay";
import { Testing } from "./testing/Testing";
import UsersAdd from "./users/UserAdd";
import { UserDevices } from "./users/UserDevices";
import UserEdit from "./users/UserEdit";
import { UserRoles } from "./users/UserRoles";
import Users from "./users/Users";

const App = () => {
    return (
        <LoadingOverlayProvider>
            <AuthProvider>
                <Routes>
                    <Route path={routes.login.url} element={<Login />} />
                    <Route path={routes.home.url} element={<Login />} />

                    <Route
                        path={routes.oauthCallback.url}
                        element={<OAuthProcessor />}
                    />

                    <Route
                        path={routes.testing.url}
                        element={
                            <PrivateRoute
                                element={<Testing />}
                                protectionRole={AppRoles.Admin}
                            />
                        }
                    />

                    <Route path={routes.recipes.url}>
                        <Route
                            index
                            element={<PrivateRoute element={<Recipes />} />}
                        />
                        <Route
                            path="add"
                            element={<PrivateRoute element={<RecipesAdd />} />}
                        />
                        <Route
                            path=":id"
                            element={<PrivateRoute element={<RecipesEdit />} />}
                        />
                        <Route
                            path="scale/:id"
                            element={
                                <PrivateRoute element={<RecipesScale />} />
                            }
                        />
                    </Route>
                    <Route path={routes.ingredients.url}>
                        <Route
                            index
                            element={<PrivateRoute element={<Ingredients />} />}
                        />
                        <Route
                            path="add"
                            element={
                                <PrivateRoute element={<IngredientsAdd />} />
                            }
                        />
                        <Route
                            path=":id"
                            element={
                                <PrivateRoute element={<IngredientEdit />} />
                            }
                        />
                    </Route>
                    <Route path={routes.tags.url}>
                        <Route
                            index
                            element={<PrivateRoute element={<Tags />} />}
                        />
                        <Route
                            path="add"
                            element={<PrivateRoute element={<TagsAdd />} />}
                        />
                        <Route
                            path=":id"
                            element={<PrivateRoute element={<TagEdit />} />}
                        />
                    </Route>
                    <Route path={routes.users.url}>
                        <Route
                            index
                            element={
                                <PrivateRoute
                                    element={<Users />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path="add"
                            element={
                                <PrivateRoute
                                    element={<UsersAdd />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path=":id"
                            element={
                                <PrivateRoute
                                    element={<UserEdit />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path="roles/:id"
                            element={
                                <PrivateRoute
                                    element={<UserRoles />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path="devices/:id"
                            element={
                                <PrivateRoute
                                    element={<UserDevices />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                    </Route>
                    <Route path={routes.role.url}>
                        <Route
                            index
                            element={
                                <PrivateRoute
                                    element={<Roles />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path="add"
                            element={
                                <PrivateRoute
                                    element={<RoleAdd />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path=":id"
                            element={
                                <PrivateRoute
                                    element={<RoleEdit />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path="permissions/:id"
                            element={
                                <PrivateRoute
                                    element={<RolePermissions />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                    </Route>
                    <Route path={routes.permissions.url}>
                        <Route
                            index
                            element={
                                <PrivateRoute
                                    element={<Permissions />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path="add"
                            element={
                                <PrivateRoute
                                    element={<PermissionAdd />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                        <Route
                            path=":id"
                            element={
                                <PrivateRoute
                                    element={<PermissionEdit />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                    </Route>

                    <Route path={routes.loginAttempts.url}>
                        <Route
                            index
                            element={
                                <PrivateRoute
                                    element={<LoginAttempts />}
                                    protectionRole={AppRoles.Admin}
                                />
                            }
                        />
                    </Route>
                </Routes>
                <ToastContainer />
                <TooltipWrapper />
                <LoadingOverlay />
            </AuthProvider>
        </LoadingOverlayProvider>
    );
};

export default App;
