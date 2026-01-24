import { Layout } from "@app/layouts/Layout";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { useEffect } from "react";
import { useLoadingOverlay } from "../../hooks/overlay/LoadingOverlayContext";

export const Testing = () => {
    const { enableGlobalOverlay: setLoading, enableCloseButton } =
        useLoadingOverlay();

    const onClick = async () => {
        setLoading(true);
    };

    useEffect(() => {
        enableCloseButton(true);

        return () => {
            enableCloseButton(false);
        };
    }, [enableCloseButton]);

    return (
        <Layout>
            <div className="p-4">
                <ButtonFilled onClick={onClick}>Test poga</ButtonFilled>
            </div>
        </Layout>
    );
};
