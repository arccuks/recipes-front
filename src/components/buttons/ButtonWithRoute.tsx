import { Add } from "@carbon/icons-react";
import { useNavigate } from "react-router-dom";
import { IRoute } from "../../constants/routes";
import { IButtonBase } from "./ButtonBase";
import { ButtonCircle } from "./ButtonCircle";

export interface IButtonWithRoute extends IButtonBase {
    route: IRoute;
}

export const ButtonWithRoute = ({ route, ...props }: IButtonWithRoute) => {
    const navigate = useNavigate();

    return (
        <ButtonCircle
            {...props}
            onClick={() => navigate(route.url)}
            className="p-1!"
            tooltip={{ tooltip: route.name }}
        >
            <Add size={24} />
        </ButtonCircle>
    );
};
