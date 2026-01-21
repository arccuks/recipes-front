import { useEffect } from "react";
import { ButtonFilled } from "../../components/buttons/ButtonFilled";
import { useLoadingOverlay } from "../../overlay/LoadingOverlayContext";
import { Layout } from "../layouts/Layout";

export interface ITesting {}

export const Testing = ({}: ITesting) => {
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
    }, []);

    return (
        <Layout>
            <div className="p-4">
                <ButtonFilled onClick={onClick}>Test poga</ButtonFilled>
            </div>
        </Layout>
    );
};
