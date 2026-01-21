import { ButtonBase, IButtonBase } from "./ButtonBase";

export const ButtonFilled = ({ className = "", variant = "primary", ...props }: IButtonBase) => {
    return <ButtonBase {...props} variant={variant} className={className} />;
};
