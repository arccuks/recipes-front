import { ButtonFilled } from "../../components/buttons/ButtonFilled";
import { useLoadingOverlay } from "../../overlay/LoadingOverlayContext";
import "./LoadingOverlay.css";

export const LoadingOverlay = () => {
    const { showGlobalOverlay, enableGlobalOverlay, showCloseButton } =
        useLoadingOverlay();

    if (!showGlobalOverlay) {
        return null;
    }

    return (
        <div className="loading-overlay absolute bg-[var(--color-surface-alt)] w-full h-full flex flex-col gap-4 items-center justify-center z-1">
            <div className="spinner-border spinner-border--outer">
                <div className="spinner">
                    <div className="spinner-border spinner-border--inner"></div>
                </div>
            </div>
            <span className="text-[var(--color-text-primary)]">
                Notiek datu ielāde...
            </span>
            {showCloseButton && (
                <ButtonFilled onClick={() => enableGlobalOverlay(false)}>
                    Aizvērt
                </ButtonFilled>
            )}
        </div>
    );
};
