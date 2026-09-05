import { Close } from "@carbon/icons-react";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { Classname } from "../../utils/Classname";
import { ButtonCircle } from "../buttons/ButtonCircle";

export interface IFullscreenOverlay {
    onClose: () => void;
    children: React.ReactNode;
    /** Overrides the layout of the content column, e.g. to centre a single element. */
    className?: string;
    closeTooltip?: string;
}

/**
 * An edge to edge dark overlay for content that wants the whole screen - images, video, a map.
 * `Modal` is the one to use for a dialog: it is a bounded card on a surface background.
 */
export const FullscreenOverlay = ({
    onClose,
    children,
    className,
    closeTooltip = "Aizvērt",
}: IFullscreenOverlay) => {
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = previousOverflow;
        };
    }, [onClose]);

    /**
     * Only the backdrop closes - a click that lands on the content must not.
     * React sends portal events on to the owning tree, so nothing may escape either -
     * the opener can sit inside a clickable card.
     */
    const handleBackdropClick = (event: React.MouseEvent) => {
        event.stopPropagation();

        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    const overlayClassname = new Classname(
        "fixed inset-0 z-50 flex flex-col gap-2 bg-black/95 p-2 sm:p-4",
    ).add(className).classname;

    return createPortal(
        <div className={overlayClassname} onClick={handleBackdropClick}>
            {children}
            <ButtonCircle
                className="absolute top-3 left-3"
                tooltip={{ tooltip: closeTooltip }}
                onClick={onClose}
            >
                <Close size={20} />
            </ButtonCircle>
        </div>,
        document.body,
    );
};
