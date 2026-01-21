import { Close } from "@carbon/icons-react";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { Classname } from "../../utils/Classname";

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
    className
}) => {
    // Handle escape key press
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const modalCn = new Classname(
        `fixed inset-0 z-50 flex items-center justify-center p-4`
    );

    const backdropCn = new Classname(
        `fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm`
    );

    const contentCn = new Classname(
        `relative bg-[var(--color-surface)] rounded-xl shadow-[var(--shadow-card)] w-full ${maxWidth} max-h-[90vh] overflow-hidden`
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
                    <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
                        <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
                            {title}
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-1 rounded-full hover:bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                        >
                            <Close size={20} />
                        </button>
                    </div>
                )}
                <div className="overflow-auto max-h-[calc(90vh-80px)]">
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
};