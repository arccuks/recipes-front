import { Edit, Save, User } from "@carbon/icons-react";
import { Locked } from "@carbon/icons-react";
import React, { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { Modal } from "../modal/Modal";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { ButtonOutlined } from "../buttons/ButtonOutlined";
import { Input } from "../input/Input";
import { Badge } from "../badge/Badge";
import { Card } from "../form/Card";
import { useUserProfileApi } from "../../services/userProfileService";
import {
    IUserProfile,
    IUpdateProfileRequest
} from "../../interfaces/IUserProfile";

export interface IUserProfileModal {
    isOpen: boolean;
    onClose: () => void;
}

// Types - Interface Segregation Principle
type ProfileTab = 'profile' | 'password';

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
    FETCH_FAILED: 'Failed to load profile data',
    UPDATE_FAILED: 'Failed to update profile',
    PASSWORD_CHANGE_FAILED: 'Failed to change password',
    PASSWORD_MISMATCH: 'New password and confirmation do not match',
    WEAK_PASSWORD: 'Password must be at least 6 characters long',
} as const;

const SUCCESS_MESSAGES = {
    PROFILE_UPDATED: 'Profile updated successfully! 🎉',
    PASSWORD_CHANGED: 'Password changed successfully! 🔒',
} as const;

export const UserProfileModal: React.FC<IUserProfileModal> = ({
    isOpen,
    onClose
}) => {
    // API hooks
    const { getUserProfile, updateUserProfile, changePassword } = useUserProfileApi();

    // State management - Single Responsibility
    const [activeTab, setActiveTab] = useState<ProfileTab>('profile');
    const [loading, setLoading] = useState(false);
    const [profileData, setProfileData] = useState<IUserProfile | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    // Form state
    const [profileForm, setProfileForm] = useState<ProfileFormData>({
        name: '',
        surname: '',
        email: ''
    });

    const [passwordForm, setPasswordForm] = useState<PasswordFormData>({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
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
            toast.error(error instanceof Error ? error.message : ERROR_MESSAGES.FETCH_FAILED);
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
                email: profileData.email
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
            setIsEditing(false);
            return;
        }

        setLoading(true);
        try {
            const updates: IUpdateProfileRequest = {};

            if (profileForm.name !== profileData.name) updates.name = profileForm.name;
            if (profileForm.surname !== profileData.surname) updates.surname = profileForm.surname;
            if (profileForm.email !== profileData.email) updates.email = profileForm.email;

            const response = await updateUserProfile(updates);
            if (response?.data?.user) {
                setProfileData(response.data.user);
                setIsEditing(false);
                toast.success(SUCCESS_MESSAGES.PROFILE_UPDATED);
            } else {
                toast.error(ERROR_MESSAGES.UPDATE_FAILED);
            }
        } catch (error) {
            toast.error(error instanceof Error ? error.message : ERROR_MESSAGES.UPDATE_FAILED);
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
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                });
                toast.success(SUCCESS_MESSAGES.PASSWORD_CHANGED);
            } else {
                toast.error(ERROR_MESSAGES.PASSWORD_CHANGE_FAILED);
            }
        } catch (error) {
            toast.error(error instanceof Error ? error.message : ERROR_MESSAGES.PASSWORD_CHANGE_FAILED);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        if (profileData) {
            setProfileForm({
                name: profileData.name,
                surname: profileData.surname,
                email: profileData.email
            });
        }
        setIsEditing(false);
    };

    const handleModalClose = () => {
        setIsEditing(false);
        setActiveTab('profile');
        setPasswordForm({
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
        });
        onClose();
    };

    // UI Components - DRY Principle
    const TabButton: React.FC<{
        tab: ProfileTab;
        icon: React.ReactNode;
        label: string;
        disabled?: boolean;
    }> = ({ tab, icon, label, disabled = false }) => (
        <button
            onClick={() => setActiveTab(tab)}
            disabled={disabled}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-text-primary)]'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            {icon}
            {label}
        </button>
    );

    const ProfileField: React.FC<{
        label: string;
        value: string;
        name: keyof ProfileFormData;
        type?: string;
        readonly?: boolean;
    }> = ({ label, value, name, type = "text", readonly = false }) => (
        <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-text-primary)]">
                {label}
            </label>
            <Input
                type={type}
                value={value}
                onChange={(e) => setProfileForm(prev => ({ ...prev, [name]: e.target.value }))}
                readOnly={readonly || !isEditing}
                className={readonly ? "bg-[var(--color-surface-alt)] cursor-not-allowed" : ""}
            />
        </div>
    );

    const PasswordField: React.FC<{
        label: string;
        value: string;
        name: keyof PasswordFormData;
        placeholder?: string;
    }> = ({ label, value, name, placeholder }) => (
        <div className="space-y-1">
            <label className="block text-sm font-medium text-[var(--color-text-primary)]">
                {label}
            </label>
            <Input
                type="password"
                value={value}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, [name]: e.target.value }))}
                placeholder={placeholder}
            />
        </div>
    );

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
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--color-accent)]"></div>
                        <span className="ml-3 text-[var(--color-text-secondary)]">Loading profile...</span>
                    </div>
                ) : profileData ? (
                    <div className="space-y-6">
                        {/* Tab Navigation */}
                        <div className="flex space-x-2 border-b border-[var(--color-border)] pb-4">
                            <TabButton
                                tab="profile"
                                icon={<User size={16} />}
                                label="Profile"
                            />
                            <TabButton
                                tab="password"
                                icon={<Locked size={16} />}
                                label="Password"
                                disabled={!!profileData.oauthProvider}
                            />
                        </div>

                        {/* Profile Tab */}
                        {activeTab === 'profile' && (
                            <Card>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                                            Profile Information
                                        </h3>
                                        {!isEditing ? (
                                            <ButtonOutlined
                                                onClick={() => setIsEditing(true)}
                                                disabled={loading}
                                                leftIcon={<Edit size={16} />}
                                            >
                                                Edit
                                            </ButtonOutlined>
                                        ) : (
                                            <div className="flex space-x-2">
                                                <ButtonOutlined
                                                    onClick={handleCancel}
                                                    disabled={loading}
                                                >
                                                    Cancel
                                                </ButtonOutlined>
                                                <ButtonFilled
                                                    onClick={handleProfileUpdate}
                                                    disabled={loading}
                                                    leftIcon={<Save size={16} />}
                                                >
                                                    {loading ? 'Saving...' : 'Save'}
                                                </ButtonFilled>
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <ProfileField
                                            label="Username"
                                            value={profileData.username}
                                            name="name"
                                            readonly={true}
                                        />
                                        <div className="space-y-1">
                                            <label className="block text-sm font-medium text-[var(--color-text-primary)]">
                                                Authentication Method
                                            </label>
                                            <div className="flex items-center gap-2">
                                                <Badge
                                                    variant={profileData.oauthProvider ? 'success' : 'secondary'}
                                                    size="sm"
                                                >
                                                    {profileData.oauthProvider ? `OAuth (${profileData.oauthProvider})` : 'Local Login'}
                                                </Badge>
                                            </div>
                                        </div>
                                        <ProfileField
                                            label="Name"
                                            value={profileForm.name}
                                            name="name"
                                        />
                                        <ProfileField
                                            label="Surname"
                                            value={profileForm.surname}
                                            name="surname"
                                        />
                                        <div className="md:col-span-2">
                                            <ProfileField
                                                label="Email"
                                                value={profileForm.email}
                                                name="email"
                                                type="email"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="block text-sm font-medium text-[var(--color-text-primary)]">
                                            User Roles
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {profileData.roles.length > 0 ? (
                                                profileData.roles.map((role, index) => (
                                                    <Badge
                                                        key={index}
                                                        variant={role.toLowerCase() === 'admin' ? 'warning' : 'default'}
                                                        size="sm"
                                                    >
                                                        {role}
                                                    </Badge>
                                                ))
                                            ) : (
                                                <Badge variant="secondary" size="sm">
                                                    No roles assigned
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        )}

                        {/* Password Tab */}
                        {activeTab === 'password' && (
                            <Card>
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                                        Change Password
                                    </h3>

                                    {profileData.oauthProvider ? (
                                        <div className="text-center py-8">
                                            <div className="text-[var(--color-text-secondary)] mb-4">
                                                <Locked size={48} className="mx-auto mb-2 opacity-50" />
                                                Password changes are not available for OAuth users.
                                            </div>
                                            <p className="text-sm text-[var(--color-text-secondary)]">
                                                You're signed in with {profileData.oauthProvider}.
                                                Please use your OAuth provider to manage your password.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <PasswordField
                                                label="Current Password"
                                                value={passwordForm.currentPassword}
                                                name="currentPassword"
                                                placeholder="Enter your current password"
                                            />
                                            <PasswordField
                                                label="New Password"
                                                value={passwordForm.newPassword}
                                                name="newPassword"
                                                placeholder="Enter new password (min 6 characters)"
                                            />
                                            <PasswordField
                                                label="Confirm New Password"
                                                value={passwordForm.confirmPassword}
                                                name="confirmPassword"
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
                                                    {loading ? 'Changing...' : 'Change Password'}
                                                </ButtonFilled>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </Card>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-8 text-[var(--color-text-secondary)]">
                        Failed to load profile data
                    </div>
                )}
            </div>
        </Modal>
    );
};