import { useEffect } from "react";
import { ButtonFilled } from "../../components/buttons/ButtonFilled";
import { useLoadingOverlay } from "../../overlay/LoadingOverlayContext";
import { Layout } from "../layouts/Layout";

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
