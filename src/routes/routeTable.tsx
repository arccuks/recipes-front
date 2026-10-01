import { Login } from "@/pages/login/Login";
import NotFound from "@/pages/not-found/NotFound";
import TagEdit from "@/pages/tags/TagEdit";
import { ReactElement } from "react";
import { routes } from "../constants/routes";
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
import RecipeView from "../pages/recipes/RecipeView";
import RoleAdd from "../pages/roles/RoleAdd";
import { RoleEdit } from "../pages/roles/RoleEdit";
import { RolePermissions } from "../pages/roles/RolePermissions";
import Roles from "../pages/roles/Roles";
import TagsAdd from "../pages/tags/TagAdd";
import Tags from "../pages/tags/Tags";
import { Testing } from "../pages/testing/Testing";
import UsersAdd from "../pages/users/UserAdd";
import { UserDevices } from "../pages/users/UserDevices";
import UserEdit from "../pages/users/UserEdit";
import { UserRoles } from "../pages/users/UserRoles";
import Users from "../pages/users/Users";

export interface IRouteEntry {
    /** Route pattern. Always built from `routes` so links and patterns cannot drift. */
    path: string;
    element: ReactElement;
}

/** Reachable without logging in. */
export const publicRoutes: IRouteEntry[] = [
    { path: routes.login.url, element: <Login /> },
    { path: routes.home.url, element: <Login /> },
    { path: routes.oauthCallback.url, element: <OAuthProcessor /> },
];

/** Any logged-in user. */
export const protectedRoutes: IRouteEntry[] = [
    { path: routes.recipes.url, element: <Recipes /> },
    { path: routes.recipeAdd.url, element: <RecipesAdd /> },
    { path: routes.recipeEdit.url(":id"), element: <RecipesEdit /> },
    { path: routes.recipeScale.url(":id"), element: <RecipesScale /> },
    { path: routes.recipeView.url(":id"), element: <RecipeView /> },

    { path: routes.ingredients.url, element: <Ingredients /> },
    { path: routes.ingredientAdd.url, element: <IngredientsAdd /> },
    { path: routes.ingredientEdit.url(":id"), element: <IngredientEdit /> },

    { path: routes.tags.url, element: <Tags /> },
    { path: routes.tagAdd.url, element: <TagsAdd /> },
    { path: routes.tagEdit.url(":id"), element: <TagEdit /> },

    { path: "*", element: <NotFound /> },
];

/** Requires AppRoles.Admin. */
export const adminRoutes: IRouteEntry[] = [
    { path: routes.users.url, element: <Users /> },
    { path: routes.userAdd.url, element: <UsersAdd /> },
    { path: routes.userEdit.url(":id"), element: <UserEdit /> },
    { path: routes.userRoles.url(":id"), element: <UserRoles /> },
    { path: routes.userDevices.url(":id"), element: <UserDevices /> },

    { path: routes.role.url, element: <Roles /> },
    { path: routes.roleAdd.url, element: <RoleAdd /> },
    { path: routes.roleEdit.url(":id"), element: <RoleEdit /> },
    { path: routes.rolePermissions.url(":id"), element: <RolePermissions /> },

    { path: routes.permissions.url, element: <Permissions /> },
    { path: routes.permissionAdd.url, element: <PermissionAdd /> },
    { path: routes.permissionEdit.url(":id"), element: <PermissionEdit /> },

    { path: routes.loginAttempts.url, element: <LoginAttempts /> },
    { path: routes.testing.url, element: <Testing /> },
];
