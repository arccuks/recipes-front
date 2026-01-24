import "./Spinner.css";

export interface ISpinner {
    size?: string;
    text?: string;
    className?: string;
}

export const Spinner = ({ size, text, className = "" }: ISpinner) => {
    const style = size ? { "--spinner-size": size } as React.CSSProperties : undefined;

    return (
        <div className={`spinner-container flex flex-col gap-4 items-center ${className}`} style={style}>
            <div className="spinner-border spinner-border--outer">
                <div className="spinner">
                    <div className="spinner-border spinner-border--inner"></div>
                </div>
            </div>
            {text && (
                <span className="text-(--color-text-primary)">{text}</span>
            )}
        </div>
    );
};
