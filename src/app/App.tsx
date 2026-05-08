import { Login } from "@/pages/login/Login";
import NotFound from "@/pages/not-found/NotFound";
import TagEdit from "@/pages/tags/TagEdit";
import { TooltipWrapper } from "@components/tooltip/TooltipWrapper";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "../auth/AuthProvider";
import { AppRoles } from "../constants/AppRoles";
import { routes } from "../constants/routes";
import { LoadingOverlayProvider } from "../hooks/overlay/LoadingOverlayProvider";
import IngredientsAdd from "../pages/ingredients/IngredientAdd";
import IngredientEdit from "../pages/ingredients/IngredientEdit";
import Ingredients from "../pages/ingredients/Ingredients";
import LoginAttempts from "../pages/login-attempts/LoginAttempts";
import { OAuthProcessor } from "../pages/login/OAuthProcessor";
import PermissionAdd from "../pages/permissions/PermissionAdd";
import PermissionEdit from "../pages/permissions/PermissionEdit";
import Permissions from "../pages/permissions/Permissions";
import Recipes from "../pages/recipes/Recipes";
import RecipesAdd from "../pages/recipes/RecipesAdd";
import RecipesEdit from "../pages/recipes/RecipesEdit";
import RecipesScale from "../pages/recipes/RecipesScale";
import RoleAdd from "../pages/roles/RoleAdd";
import { RoleEdit } from "../pages/roles/RoleEdit";
import { RolePermissions } from "../pages/roles/RolePermissions";
import Roles from "../pages/roles/Roles";
import TagsAdd from "../pages/tags/TagAdd";
import Tags from "../pages/tags/Tags";
import { LoadingOverlay } from "../pages/testing/LoadingOverlay";
import { Testing } from "../pages/testing/Testing";
import UsersAdd from "../pages/users/UserAdd";
import { UserDevices } from "../pages/users/UserDevices";
import UserEdit from "../pages/users/UserEdit";
import { UserRoles } from "../pages/users/UserRoles";
import Users from "../pages/users/Users";
import { PrivateRoute } from "../routes/PrivateRoute";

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

                    <Route
                        path="*"
                        element={<PrivateRoute element={<NotFound />} />}
                    />
                </Routes>
                <ToastContainer />
                <TooltipWrapper />
                <LoadingOverlay />
            </AuthProvider>
        </LoadingOverlayProvider>
    );
};

export default App;
