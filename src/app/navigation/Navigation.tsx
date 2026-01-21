import { Logout, Menu } from "@carbon/icons-react/lib/generated/bucket-11";
import { Close } from "@carbon/icons-react/lib/generated/bucket-3";
import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { ButtonFilled } from "../../components/buttons/ButtonFilled";
import { UserProfileModal } from "../../components/user-profile/UserProfileModal";
import { AppRoles } from "../../constants/AppRoles";
import { routes } from "../../constants/routes";
import { useAccessPermissions } from "../../hooks/useAccessPermissions";
import "./Navigation.css";
import { NavItem } from "./NavItem";
import { NavList } from "./NavList";

export const Navigation = () => {
    const { logout, isAuthenticated, username } = useAuth();
    const { userHasRole } = useAccessPermissions();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

    const isAdmin = userHasRole(AppRoles.Admin);

    if (!isAuthenticated) {
        return null;
    }

    const toggleMenu = () => setIsMobileMenuOpen((prev) => !prev);

    return (
        <nav className="nav flex items-center justify-between m-0 px-4 lg:px-8 py-3 lg:py-4 bg-[var(--color-surface)] text-[var(--color-text-primary)]">
            <div className="nav-container">
                <div
                    className="block lg:hidden cursor-pointer"
                    onClick={toggleMenu}
                >
                    {isMobileMenuOpen ? (
                        <Close size={24} />
                    ) : (
                        <Menu size={24} />
                    )}
                </div>

                <div className={`nav-links ${isMobileMenuOpen ? "open" : ""}`}>
                    <NavList>
                        <NavItem route={routes.recipes} />
                        <NavItem route={routes.ingredients} />
                        <NavItem route={routes.tags} />

                        {isAdmin && (
                            <>
                                <NavItem route={routes.testing} />
                                <NavItem route={routes.loginAttempts} />
                                <NavItem route={routes.users} />
                                <NavItem route={routes.role} />
                                <NavItem route={routes.permissions} />
                            </>
                        )}
                    </NavList>
                </div>

                <div className="user-actions ml-auto">
                    <span className="mr-2">
                        Sveiks,{" "}
                        <span
                            className="underline cursor-pointer hover:text-[var(--color-accent)] transition-colors"
                            onClick={() => setIsProfileModalOpen(true)}
                        >
                            {username}
                        </span>
                        !
                    </span>
                    <ButtonFilled
                        onClick={logout}
                        tooltip={{ tooltip: "Iziet" }}
                        leftIcon={<Logout />}
                    />
                </div>
            </div>

            {/* User Profile Modal */}
            <UserProfileModal
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
            />
        </nav>
    );
};
