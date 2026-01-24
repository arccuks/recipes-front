import { Save } from "@carbon/icons-react";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { IUpdateProfileRequest, IUserProfile } from "../../interfaces/IUserProfile";
import { useUserProfileApi } from "../../services/userProfileService";
import { Badge } from "../badge/Badge";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { Card } from "../form/Card";
import { Input } from "../input/Input";

interface ProfileFormData {
    name: string;
    surname: string;
    email: string;
}

export interface IUserDataForm {
    profileData: IUserProfile;
    onProfileUpdated?: (user: IUserProfile) => void;
}

export const UserDataForm: React.FC<IUserDataForm> = ({
    profileData,
    onProfileUpdated,
}) => {
    const { updateUserProfile } = useUserProfileApi();
    const [loading, setLoading] = useState(false);
    const [profileForm, setProfileForm] = useState<ProfileFormData>({
        name: "",
        surname: "",
        email: "",
    });

    useEffect(() => {
        setProfileForm({
            name: profileData.name,
            surname: profileData.surname,
            email: profileData.email,
        });
    }, [profileData]);

    const handleProfileUpdate = async () => {
        const hasChanges =
            profileForm.name !== profileData.name ||
            profileForm.surname !== profileData.surname ||
            profileForm.email !== profileData.email;

        if (!hasChanges) {
            return;
        }

        const updates: IUpdateProfileRequest = {};

        if (profileForm.name !== profileData.name)
            updates.name = profileForm.name;
        if (profileForm.surname !== profileData.surname)
            updates.surname = profileForm.surname;
        if (profileForm.email !== profileData.email)
            updates.email = profileForm.email;

        setLoading(true);
        try {
            const response = await updateUserProfile(updates);
            if (response?.data?.user) {
                onProfileUpdated?.(response.data.user);
                toast.success("Profile updated successfully!");
            } else {
                toast.error("Failed to update profile");
            }
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Failed to update profile"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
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
                                variant={profileData.oauthProvider ? "success" : "secondary"}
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
                            profileData.roles.map((role, index) => (
                                <Badge
                                    key={index}
                                    variant={role.toLowerCase() === "admin" ? "warning" : "default"}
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
    );
};
