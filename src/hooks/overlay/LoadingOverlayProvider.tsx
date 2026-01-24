import { useState } from "react";
import { LoadingOverlayContext } from "./LoadingOverlayContext";

export const LoadingOverlayProvider = ({
    children,
}: React.HTMLAttributes<HTMLElement>) => {
    const [globalOverlay, setGlobalOverlay] = useState(false);
    const [showCloseButton, enableCloseButton] = useState(false);

    return (
        <LoadingOverlayContext.Provider
            value={{
                showGlobalOverlay: globalOverlay,
                enableGlobalOverlay: setGlobalOverlay,
                showCloseButton,
                enableCloseButton,
            }}
        >
            {children}
        </LoadingOverlayContext.Provider>
    );
};
