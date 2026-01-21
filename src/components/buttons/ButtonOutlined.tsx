import { ButtonBase, IButtonBase } from "./ButtonBase";

export const ButtonOutlined = ({ className = "", variant = "outline", ...props }: IButtonBase) => {
    return <ButtonBase {...props} variant={variant} className={className} />;
};
