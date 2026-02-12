import { NavLink } from "react-router-dom";
import { IRoute } from "../../constants/routes";
import "./NavItem.css";

export interface INavItem {
    route: IRoute;
    onClick?: () => void;
}

export const NavItem = ({ route, onClick }: INavItem) => {
    return (
        <li className="sidebar-item">
            <NavLink
                className="sidebar-item-link"
                to={route.url}
                onClick={onClick}
            >
                <span className="sidebar-item-icon">{route.icon}</span>
                <span className="sidebar-item-label">{route.name}</span>
            </NavLink>
        </li>
    );
};
