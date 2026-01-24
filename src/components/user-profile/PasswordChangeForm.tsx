import { Locked } from "@carbon/icons-react";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useUserProfileApi } from "../../services/userProfileService";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { Card } from "../form/Card";
import { Input } from "../input/Input";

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
            toast.error("New password and confirmation do not match");
            return;
        }

        if (passwordForm.newPassword.length < 6) {
            toast.error("Password must be at least 6 characters long");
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
                toast.success("Password changed successfully!");
            } else {
                toast.error("Failed to change password");
            }
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Failed to change password"
            );
        } finally {
            setLoading(false);
        }
    };

    if (oauthProvider) {
        return (
            <Card>
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-(--color-text-primary)">
                        Change Password
                    </h3>
                    <div className="text-center py-8">
                        <div className="text-(--color-text-secondary) mb-4">
                            <Locked size={48} className="mx-auto mb-2 opacity-50" />
                            Password changes are not available for OAuth users.
                        </div>
                        <p className="text-sm text-(--color-text-secondary)">
                            You're signed in with {oauthProvider}. Please use your
                            OAuth provider to manage your password.
                        </p>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <Card>
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-(--color-text-primary)">
                    Change Password
                </h3>

                <Input
                    label="Current Password"
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                        setPasswordForm((prev) => ({
                            ...prev,
                            currentPassword: e.target.value,
                        }))
                    }
                    placeholder="Enter your current password"
                />
                <Input
                    label="New Password"
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                        setPasswordForm((prev) => ({
                            ...prev,
                            newPassword: e.target.value,
                        }))
                    }
                    placeholder="Enter new password (min 6 characters)"
                />
                <Input
                    label="Confirm New Password"
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                        setPasswordForm((prev) => ({
                            ...prev,
                            confirmPassword: e.target.value,
                        }))
                    }
                    placeholder="Confirm your new password"
                />

                <div className="flex justify-end">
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
                        {loading ? "Changing..." : "Change Password"}
                    </ButtonFilled>
                </div>
            </div>
        </Card>
    );
};
