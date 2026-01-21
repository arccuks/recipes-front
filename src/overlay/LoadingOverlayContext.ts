import { createContext, useContext } from "react";

export const LoadingOverlayContext = createContext({
    showGlobalOverlay: false,
    enableGlobalOverlay: (_state: boolean) => {},
    showCloseButton: false,
    enableCloseButton: (_state: boolean) => {},
});

export const useLoadingOverlay = () => {
    return useContext(LoadingOverlayContext);
};
