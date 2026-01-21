import React from "react";

export interface INavList {
    children?: React.ReactNode;
}

export const NavList = ({ children }: INavList) => {
    return <ul className="flex list-none m-0 p-0">{children}</ul>;
};
