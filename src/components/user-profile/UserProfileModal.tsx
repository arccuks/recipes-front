import { Locked, Save, User } from "@carbon/icons-react";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
    IUpdateProfileRequest,
    IUserProfile,
} from "../../interfaces/IUserProfile";
import { useUserProfileApi } from "../../services/userProfileService";
import { Badge } from "../badge/Badge";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { Card } from "../form/Card";
import { Input } from "../input/Input";
import { Modal } from "../modal/Modal";
import { TabButton } from "../tabs";

export interface IUserProfileModal {
    isOpen: boolean;
    onClose: () => void;
}

// Types - Interface Segregation Principle
type ProfileTab = "profile" | "password";

interface ProfileFormData {
    name: string;
    surname: string;
    email: string;
}

interface PasswordFormData {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

// Constants - DRY Principle
const ERROR_MESSAGES = {
    FETCH_FAILED: "Failed to load profile data",
    UPDATE_FAILED: "Failed to update profile",
    PASSWORD_CHANGE_FAILED: "Failed to change password",
    PASSWORD_MISMATCH: "New password and confirmation do not match",
    WEAK_PASSWORD: "Password must be at least 6 characters long",
} as const;

const SUCCESS_MESSAGES = {
    PROFILE_UPDATED: "Profile updated successfully! 🎉",
    PASSWORD_CHANGED: "Password changed successfully! 🔒",
} as const;

export const UserProfileModal: React.FC<IUserProfileModal> = ({
    isOpen,
    onClose,
}) => {
    // API hooks
    const { getUserProfile, updateUserProfile, changePassword } =
        useUserProfileApi();

    // State management - Single Responsibility
    const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
    const [loading, setLoading] = useState(false);
    const [profileData, setProfileData] = useState<IUserProfile | null>(null);

    // Form state
    const [profileForm, setProfileForm] = useState<ProfileFormData>({
        name: "",
        surname: "",
        email: "",
    });

    const [passwordForm, setPasswordForm] = useState<PasswordFormData>({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    // Business Logic - Single Responsibility Principle
    const loadProfileData = useCallback(async () => {
        setLoading(true);
        try {
            const response = await getUserProfile();
            if (response?.data) {
                setProfileData(response.data);
            } else {
                toast.error(ERROR_MESSAGES.FETCH_FAILED);
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : ERROR_MESSAGES.FETCH_FAILED,
            );
        } finally {
            setLoading(false);
        }
    }, [getUserProfile]);

    // Load profile data when modal opens
    useEffect(() => {
        if (isOpen) {
            loadProfileData();
        }
    }, [isOpen, loadProfileData]);

    // Reset form when profile data changes
    useEffect(() => {
        if (profileData) {
            setProfileForm({
                name: profileData.name,
                surname: profileData.surname,
                email: profileData.email,
            });
        }
    }, [profileData]);

    const handleProfileUpdate = async () => {
        if (!profileData) return;

        // Check if any changes were made
        const hasChanges =
            profileForm.name !== profileData.name ||
            profileForm.surname !== profileData.surname ||
            profileForm.email !== profileData.email;

        if (!hasChanges) {
            return;
        }

        setLoading(true);
        try {
            const updates: IUpdateProfileRequest = {};

            if (profileForm.name !== profileData.name)
                updates.name = profileForm.name;
            if (profileForm.surname !== profileData.surname)
                updates.surname = profileForm.surname;
            if (profileForm.email !== profileData.email)
                updates.email = profileForm.email;

            const response = await updateUserProfile(updates);
            if (response?.data?.user) {
                setProfileData(response.data.user);
                toast.success(SUCCESS_MESSAGES.PROFILE_UPDATED);
            } else {
                toast.error(ERROR_MESSAGES.UPDATE_FAILED);
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : ERROR_MESSAGES.UPDATE_FAILED,
            );
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async () => {
        // Validation
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            toast.error(ERROR_MESSAGES.PASSWORD_MISMATCH);
            return;
        }

        if (passwordForm.newPassword.length < 6) {
            toast.error(ERROR_MESSAGES.WEAK_PASSWORD);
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
                toast.success(SUCCESS_MESSAGES.PASSWORD_CHANGED);
            } else {
                toast.error(ERROR_MESSAGES.PASSWORD_CHANGE_FAILED);
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : ERROR_MESSAGES.PASSWORD_CHANGE_FAILED,
            );
        } finally {
            setLoading(false);
        }
    };

    const handleModalClose = () => {
        setActiveTab("profile");
        setPasswordForm({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        });
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleModalClose}
            title="User Profile"
            maxWidth="max-w-2xl"
        >
            <div className="p-6">
                {loading && !profileData ? (
                    <div className="flex items-center justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-(--color-accent)"></div>
                        <span className="ml-3 text-(--color-text-secondary)">
                            Loading profile...
                        </span>
                    </div>
                ) : profileData ? (
                    <div className="space-y-6">
                        {/* Tab Navigation */}
                        <div className="flex space-x-2 border-b border-(--color-border) pb-4">
                            <TabButton<ProfileTab>
                                tab="profile"
                                activeTab={activeTab}
                                onTabChange={setActiveTab}
                                icon={<User size={16} />}
                                label="Profile"
                            />
                            <TabButton<ProfileTab>
                                tab="password"
                                activeTab={activeTab}
                                onTabChange={setActiveTab}
                                icon={<Locked size={16} />}
                                label="Password"
                                disabled={!!profileData.oauthProvider}
                            />
                        </div>

                        {/* Profile Tab */}
                        {activeTab === "profile" && (
                            <Card>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-semibold text-(--color-text-primary)">
                                            Profile Information
                                        </h3>
                                        <ButtonFilled
                                            onClick={handleProfileUpdate}
                                            disabled={loading}
                                            leftIcon={<Save size={16} />}
                                        >
                                            {loading ? "Saving..." : "Save"}
                                        </ButtonFilled>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Username"
                                            value={profileData.username}
                                            readOnly={true}
                                            className="bg-(--color-surface-alt) cursor-not-allowed"
                                        />
                                        <div className="space-y-1">
                                            <label className="block text-sm font-medium text-(--color-text-primary)">
                                                Authentication Method
                                            </label>
                                            <div className="flex items-center gap-2">
                                                <Badge
                                                    variant={
                                                        profileData.oauthProvider
                                                            ? "success"
                                                            : "secondary"
                                                    }
                                                    size="sm"
                                                >
                                                    {profileData.oauthProvider
                                                        ? `OAuth (${profileData.oauthProvider})`
                                                        : "Local Login"}
                                                </Badge>
                                            </div>
                                        </div>
                                        <Input
                                            label="Name"
                                            value={profileForm.name}
                                            onChange={(e) =>
                                                setProfileForm((prev) => ({
                                                    ...prev,
                                                    name: e.target.value,
                                                }))
                                            }
                                        />
                                        <Input
                                            label="Surname"
                                            value={profileForm.surname}
                                            onChange={(e) =>
                                                setProfileForm((prev) => ({
                                                    ...prev,
                                                    surname: e.target.value,
                                                }))
                                            }
                                        />
                                        <div className="md:col-span-2">
                                            <Input
                                                label="Email"
                                                type="email"
                                                value={profileForm.email}
                                                onChange={(e) =>
                                                    setProfileForm((prev) => ({
                                                        ...prev,
                                                        email: e.target.value,
                                                    }))
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="block text-sm font-medium text-(--color-text-primary)">
                                            User Roles
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {profileData.roles.length > 0 ? (
                                                profileData.roles.map(
                                                    (role, index) => (
                                                        <Badge
                                                            key={index}
                                                            variant={
                                                                role.toLowerCase() ===
                                                                "admin"
                                                                    ? "warning"
                                                                    : "default"
                                                            }
                                                            size="sm"
                                                        >
                                                            {role}
                                                        </Badge>
                                                    ),
                                                )
                                            ) : (
                                                <Badge
                                                    variant="secondary"
                                                    size="sm"
                                                >
                                                    No roles assigned
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        )}

                        {/* Password Tab */}
                        {activeTab === "password" && (
                            <Card>
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-(--color-text-primary)">
                                        Change Password
                                    </h3>

                                    {profileData.oauthProvider ? (
                                        <div className="text-center py-8">
                                            <div className="text-(--color-text-secondary) mb-4">
                                                <Locked
                                                    size={48}
                                                    className="mx-auto mb-2 opacity-50"
                                                />
                                                Password changes are not
                                                available for OAuth users.
                                            </div>
                                            <p className="text-sm text-(--color-text-secondary)">
                                                You're signed in with{" "}
                                                {profileData.oauthProvider}.
                                                Please use your OAuth provider
                                                to manage your password.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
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
                                                    onClick={
                                                        handlePasswordChange
                                                    }
                                                    disabled={
                                                        loading ||
                                                        !passwordForm.currentPassword ||
                                                        !passwordForm.newPassword ||
                                                        !passwordForm.confirmPassword
                                                    }
                                                    leftIcon={
                                                        <Locked size={16} />
                                                    }
                                                >
                                                    {loading
                                                        ? "Changing..."
                                                        : "Change Password"}
                                                </ButtonFilled>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </Card>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-8 text-(--color-text-secondary)">
                        Failed to load profile data
                    </div>
                )}
            </div>
        </Modal>
    );
};
