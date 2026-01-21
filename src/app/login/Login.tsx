import { IbmCloudGateKeeper } from "@carbon/icons-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { ButtonFilled } from "../../components/buttons/ButtonFilled";
import { Input } from "../../components/input/Input";
import { routes } from "../../constants/routes";
import { useApi2 } from "../../hooks/useApi2";
import { ILoginQueryModel } from "../../interfaces/ILoginQueryModel";
import { ILoginResponse } from "../../interfaces/ILoginResponse";
import { useLoadingOverlay } from "../../overlay/LoadingOverlayContext";
import { LayoutLogin } from "../layouts/LayoutLogin";
import "./Login.css";

export const Login = () => {
    const endpoint = "auth/login";
    const { post } = useApi2<ILoginQueryModel, ILoginResponse>({
        endpoint,
    });

    const { enableGlobalOverlay } = useLoadingOverlay();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { login, isAuthenticated, startOAuthFlow } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (
        event:
            | React.KeyboardEvent<HTMLInputElement>
            | React.MouseEvent<HTMLButtonElement>
    ) => {
        event.preventDefault();
        enableGlobalOverlay(true);

        if (!username || !password) {
            enableGlobalOverlay(false);
            return;
        }

        const response = await post({ username, password });

        if (!response?.data) {
            enableGlobalOverlay(false);
            return;
        }

        login(response.data);
        navigate(routes.recipes.url);
    };

    const handleOAuthLogin = () => {
        startOAuthFlow(routes.recipes.url);
    };

    useEffect(() => {
        if (isAuthenticated) {
            navigate(routes.recipes.url);
        }
    }, [isAuthenticated, navigate]);

    return (
        <LayoutLogin className="flex flex-col grow login">
            <section className="flex flex-col grow items-center place-content-center">
                <div className="flex flex-col gap-6 p-8 w-3xs bg-[var(--color-surface)] rounded-lg border-1 border-[var(--color-border)] shadow-lg">
                    {/* Traditional Login Form */}
                    <form className="flex flex-col gap-4">
                        <Input
                            label="Lietotājvārds:"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <Input
                            label="Parole:"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onEnter={handleLogin}
                        />
                        <ButtonFilled
                            onClick={handleLogin}
                            disabled={!username || !password}
                            className="bg-gray-600 hover:bg-gray-700"
                        >
                            Ienākt
                        </ButtonFilled>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-[var(--color-border)]"></div>
                        <span className="text-sm text-[var(--color-text-secondary)]">
                            vai
                        </span>
                        <div className="flex-1 h-px bg-[var(--color-border)]"></div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <ButtonFilled
                            onClick={handleOAuthLogin}
                            className="bg-blue-600 hover:bg-blue-700 text-white relative"
                            disabled
                        >
                            <IbmCloudGateKeeper
                                size={16}
                                className="absolute top-[calc(50%-8px)] left-3"
                            />{" "}
                            Ienākt ar NextByte
                        </ButtonFilled>
                    </div>
                </div>
            </section>
        </LayoutLogin>
    );
};
