import { MisuseOutline } from "@carbon/icons-react";

export interface IImagePreview {
    imagePath?: string;
    onClearClick?: () => void;
    disabled?: boolean;
}

export const ImagePreview = ({
    onClearClick,
    imagePath,
    disabled,
}: IImagePreview) => {
    const noImagePath = "/No-Image-Placeholder.svg";
    return (
        <span className="flex justify-center relative border-2 border-[var(--color-input-border)] rounded-md overflow-hidden">
            <a href={imagePath || noImagePath} target="_blank">
                <img
                    src={imagePath || noImagePath}
                    alt="Uploaded"
                    className="w-40 h-40 object-cover"
                />
            </a>
            {!disabled && imagePath && onClearClick && (
                <button
                    className="absolute top-1 right-1 cursor-pointer text-white hover:text-gray-300 bg-black rounded-xl"
                    onClick={onClearClick}
                >
                    <MisuseOutline />
                </button>
            )}
        </span>
    );
};
