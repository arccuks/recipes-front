import {
    ChemistryReference,
    EventsAlt,
    Eyedropper,
    IbmCloudAppId,
    IbmCloudSecurityComplianceCenterWorkloadProtection,
    Restaurant,
    Tag,
    UserRole,
} from "@carbon/icons-react";
import { ReactNode } from "react";

export interface IRoute {
    url: string;
    name: string;
    icon?: ReactNode;
}

export const routes = {
    login: {
        url: "/login",
        name: "Ielogoties",
    },
    oauthCallback: {
        url: "/oauth/callback",
        name: "OAuth Callback",
    },
    home: {
        url: "/",
        name: "Sākums",
    },
    recipes: {
        url: "/recipe",
        name: "Receptes",
        icon: <Restaurant />,
    },
    recipeAdd: {
        url: `/recipe/add`,
        name: "Receptes pievienošana",
    },
    recipeEdit: {
        url: (id: string | number) => `/recipe/${id}`,
        name: "Receptes labošana",
    },
    recipeScale: {
        url: (id: string | number) => `/recipe/scale/${id}`,
        name: "Receptes porcijas",
    },
    recipeView: {
        url: (id: string | number, portions?: number) =>
            portions
                ? `/recipe/view/${id}?portions=${portions}`
                : `/recipe/view/${id}`,
        name: "Gatavošanas saraksts",
    },

    ingredients: {
        url: "/ingredient",
        name: "Sastāvdaļas",
        icon: <ChemistryReference />,
    },
    ingredientAdd: {
        url: `/ingredient/add`,
        name: "Sastāvdaļas pievienošana",
    },
    ingredientEdit: {
        url: (id: string | number) => `/ingredient/${id}`,
        name: "Sastāvdaļas labošana",
    },

    loginAttempts: {
        url: "/login-attempt",
        name: "Autentifikācijas gadījumi",
        icon: <IbmCloudAppId />,
    },
    loginAttemptEdit: {
        url: (id: string | number) => `/login-attempt/${id}`,
        name: "Autentifikācijas gadījums",
    },

    tags: {
        url: "/tag",
        name: "Tagi",
        icon: <Tag />,
    },
    tagAdd: {
        url: `/tag/add`,
        name: "Taga pievienošana",
    },
    tagEdit: {
        url: (id: string | number) => `/tag/${id}`,
        name: "Taga labošana",
    },
    users: {
        url: "/user",
        name: "Lietotāji",
        icon: <EventsAlt />,
    },
    userAdd: {
        url: `/user/add`,
        name: "Lietotāja pievienošana",
    },
    userEdit: {
        url: (id: string | number) => `/user/${id}`,
        name: "Lietotāja labošana",
    },
    userRoles: {
        url: (id: string | number) => `/user/roles/${id}`,
        name: "Lietotāja lomu pārvaldība",
    },
    userDevices: {
        url: (id: string | number) => `/user/devices/${id}`,
        name: "Lietotāja ierīces",
    },
    permissions: {
        url: "/permission",
        name: "Tiesības",
        icon: <IbmCloudSecurityComplianceCenterWorkloadProtection />,
    },
    permissionAdd: {
        url: `/permission/add`,
        name: "Tiesību pievienošana",
    },
    permissionEdit: {
        url: (id: string | number) => `/permission/${id}`,
        name: "Tiesību labošana",
    },
    role: {
        url: "/role",
        name: "Lomas",
        icon: <UserRole />,
    },
    roleAdd: {
        url: `/role/add`,
        name: "Lomas pievienošana",
    },
    roleEdit: {
        url: (id: string | number) => `/role/${id}`,
        name: "Lomas labošana",
    },
    rolePermissions: {
        url: (id: string | number) => `/role/permissions/${id}`,
        name: "Lomas tiesību pārvaldība",
    },

    testing: {
        url: "/testing",
        name: "Testing area",
        icon: <Eyedropper />,
    },
};
