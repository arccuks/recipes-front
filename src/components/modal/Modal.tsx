import { Close } from "@carbon/icons-react";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { Classname } from "../../utils/Classname";
import { ButtonBase } from "../buttons/ButtonBase";

export interface IModal {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    title?: string;
    maxWidth?: string;
    className?: string;
}

export const Modal: React.FC<IModal> = ({
    isOpen,
    onClose,
    children,
    title,
    maxWidth = "max-w-md",
    className,
}) => {
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const modalCn = new Classname(
        `fixed inset-0 z-50 flex items-center justify-center p-4`,
    );

    const backdropCn = new Classname(
        `fixed inset-0 bg-black/60 backdrop-blur-sm`,
    );

    const contentCn = new Classname(
        `relative bg-(--color-surface-elevated) border border-(--color-border) rounded-xl shadow-2xl shadow-black/70 w-full ${maxWidth} max-h-[90vh] overflow-hidden`,
    ).add(className);

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return createPortal(
        <div className={modalCn.classname} onClick={handleBackdropClick}>
            <div className={backdropCn.classname} />
            <div className={contentCn.classname}>
                {title && (
                    <div className="flex items-center justify-between p-4 border-b border-(--color-border)">
                        <h2 className="text-xl font-semibold text-(--color-text-primary)">
                            {title}
                        </h2>
                        <ButtonBase
                            onClick={onClose}
                            variant="ghost"
                            size="sm"
                            className="p-1! min-h-0! rounded-full"
                        >
                            <Close size={20} />
                        </ButtonBase>
                    </div>
                )}
                <div className="overflow-auto max-h-[calc(90vh-80px)]">
                    {children}
                </div>
            </div>
        </div>,
        document.body,
    );
};
