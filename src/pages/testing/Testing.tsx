import { Layout } from "@app/layouts/Layout";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useLoadingOverlay } from "../../hooks/overlay/LoadingOverlayContext";

export const Testing = () => {
    const { enableGlobalOverlay: setLoading, enableCloseButton } =
        useLoadingOverlay();

    const onClick = async () => {
        setLoading(true);
    };

    const onClickSendNotification = async () => {
        toast.success("Test notification");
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
            <div className="p-4">
                <ButtonFilled onClick={onClickSendNotification}>
                    Notification
                </ButtonFilled>
            </div>
        </Layout>
    );
};
