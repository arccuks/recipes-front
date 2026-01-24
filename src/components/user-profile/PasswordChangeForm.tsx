import { Locked } from "@carbon/icons-react";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useUserProfileApi } from "../../services/userProfileService";
import { Alert } from "../alert";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { Card } from "../form/Card";
import { Input } from "../input/Input";
import { FormHeader } from "./FormHeader";

interface PasswordFormData {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export interface IPasswordChangeForm {
    oauthProvider?: string;
}

export const PasswordChangeForm: React.FC<IPasswordChangeForm> = ({
    oauthProvider,
}) => {
    const { changePassword } = useUserProfileApi();
    const [loading, setLoading] = useState(false);
    const [passwordForm, setPasswordForm] = useState<PasswordFormData>({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const handlePasswordChange = async () => {
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            toast.error("Jaunā parole un apstiprinājums nesakrīt");
            return;
        }

        if (passwordForm.newPassword.length < 6) {
            toast.error("Parolei jābūt vismaz 6 simbolus garai");
            return;
        }

        setLoading(true);
        try {
            const response = await changePassword(passwordForm);
            if (response?.data) {
                setPasswordForm({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                });
                toast.success("Parole veiksmīgi nomainīta!");
            } else {
                toast.error("Neizdevās nomainīt paroli");
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Neizdevās nomainīt paroli",
            );
        } finally {
            setLoading(false);
        }
    };

    if (oauthProvider) {
        return (
            <Card>
                <div className="space-y-4">
                    <FormHeader title="Mainīt paroli" />
                    <Alert variant="info" title="Paroles maiņa nav pieejama">
                        Jūs esat pieteicies ar {oauthProvider}. Lūdzu,
                        izmantojiet savu OAuth pakalpojumu, lai pārvaldītu
                        paroli.
                    </Alert>
                </div>
            </Card>
        );
    }

    return (
        <Card>
            <div className="space-y-4">
                <FormHeader
                    title="Mainīt paroli"
                    action={
                        <ButtonFilled
                            onClick={handlePasswordChange}
                            disabled={
                                loading ||
                                !passwordForm.currentPassword ||
                                !passwordForm.newPassword ||
                                !passwordForm.confirmPassword
                            }
                            leftIcon={<Locked size={16} />}
                        >
                            {loading ? "Maina..." : "Mainīt"}
                        </ButtonFilled>
                    }
                />

                <Input
                    label="Pašreizējā parole"
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                        setPasswordForm((prev) => ({
                            ...prev,
                            currentPassword: e.target.value,
                        }))
                    }
                    placeholder="Ievadiet pašreizējo paroli"
                />
                <Input
                    label="Jaunā parole"
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                        setPasswordForm((prev) => ({
                            ...prev,
                            newPassword: e.target.value,
                        }))
                    }
                    placeholder="Ievadiet jauno paroli (min 6 simboli)"
                />
                <Input
                    label="Apstiprināt jauno paroli"
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                        setPasswordForm((prev) => ({
                            ...prev,
                            confirmPassword: e.target.value,
                        }))
                    }
                    placeholder="Apstipriniet jauno paroli"
                />
            </div>
        </Card>
    );
};
