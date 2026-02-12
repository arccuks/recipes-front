import { Close, Logout, Menu } from "@carbon/icons-react";
import { ButtonCircle } from "@components/buttons/ButtonCircle";
import { UserProfileModal } from "@components/user-profile/UserProfileModal";
import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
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
    const closeMenu = () => setIsMobileMenuOpen(false);

    return (
        <>
            {/* Mobile: thin top bar with hamburger */}
            <div className="sidebar-topbar flex lg:hidden">
                <button
                    className="sidebar-hamburger"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <Close size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile: overlay backdrop */}
            {isMobileMenuOpen && (
                <div
                    className="sidebar-overlay lg:hidden"
                    onClick={closeMenu}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`sidebar ${isMobileMenuOpen ? "sidebar--open" : ""}`}
            >
                <nav className="sidebar-nav">
                    <NavList>
                        <NavItem route={routes.recipes} onClick={closeMenu} />
                        <NavItem
                            route={routes.ingredients}
                            onClick={closeMenu}
                        />
                        <NavItem route={routes.tags} onClick={closeMenu} />

                        {isAdmin && (
                            <>
                                <NavItem
                                    route={routes.testing}
                                    onClick={closeMenu}
                                />
                                <NavItem
                                    route={routes.loginAttempts}
                                    onClick={closeMenu}
                                />
                                <NavItem
                                    route={routes.users}
                                    onClick={closeMenu}
                                />
                                <NavItem
                                    route={routes.role}
                                    onClick={closeMenu}
                                />
                                <NavItem
                                    route={routes.permissions}
                                    onClick={closeMenu}
                                />
                            </>
                        )}
                    </NavList>
                </nav>

                <div className="sidebar-footer">
                    <span
                        className="sidebar-username"
                        onClick={() => setIsProfileModalOpen(true)}
                    >
                        {username}
                    </span>
                    <ButtonCircle
                        onClick={logout}
                        tooltip={{ tooltip: "Iziet" }}
                        leftIcon={<Logout />}
                    />
                </div>
            </aside>

            <UserProfileModal
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
            />
        </>
    );
};
