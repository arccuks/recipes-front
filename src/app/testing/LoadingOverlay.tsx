import { ButtonFilled } from "../../components/buttons/ButtonFilled";
import { Spinner } from "../../components/spinner";
import { useLoadingOverlay } from "../../overlay/LoadingOverlayContext";

export const LoadingOverlay = () => {
    const { showGlobalOverlay, enableGlobalOverlay, showCloseButton } =
        useLoadingOverlay();

    if (!showGlobalOverlay) {
        return null;
    }

    return (
        <div className="loading-overlay absolute bg-(--color-surface-alt) w-full h-full flex flex-col gap-4 items-center justify-center z-1">
            <Spinner text="Notiek datu ielāde..." />
            {showCloseButton && (
                <ButtonFilled onClick={() => enableGlobalOverlay(false)}>
                    Aizvērt
                </ButtonFilled>
            )}
        </div>
    );
};
