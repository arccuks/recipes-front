import { useNavigate } from "react-router-dom";
import { Classname } from "../../utils/Classname";
import { IButtonBase } from "./ButtonBase";
import { ButtonOutlined } from "./ButtonOutlined";

export const ButtonGoBack = ({ className, ...props }: IButtonBase) => {
    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1);
    };

    const cn = new Classname("uppercase").add(className);
    const text = "Atpakaļ";

    return (
        <ButtonOutlined
            {...props}
            className={cn.classname}
            onClick={goBack}
            tooltip={{ tooltip: text }}
        >
            {text}
        </ButtonOutlined>
    );
};
