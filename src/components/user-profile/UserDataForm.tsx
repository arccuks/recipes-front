import { Save } from "@carbon/icons-react";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useProfileApi } from "@api";
import {
    IUpdateProfileRequest,
    IUserProfile,
} from "../../interfaces/IUserProfile";
import { Badge } from "../badge/Badge";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { Card } from "../form/Card";
import { Input } from "../input/Input";
import { FieldGroup } from "./FieldGroup";
import { FormHeader } from "./FormHeader";

interface ProfileFormData {
    name: string;
    surname: string;
    email: string;
}

const toFormData = (profile: IUserProfile): ProfileFormData => ({
    name: profile.name,
    surname: profile.surname,
    email: profile.email,
});

export interface IUserDataForm {
    profileData: IUserProfile;
    onProfileUpdated?: (user: IUserProfile) => void;
}

export const UserDataForm: React.FC<IUserDataForm> = ({
    profileData,
    onProfileUpdated,
}) => {
    const { save } = useProfileApi();
    const [loading, setLoading] = useState(false);
    const [profileForm, setProfileForm] = useState<ProfileFormData>(() =>
        toFormData(profileData),
    );
    const [syncedProfile, setSyncedProfile] = useState(profileData);

    // Reset the draft whenever a fresh profile arrives from the server.
    if (syncedProfile !== profileData) {
        setSyncedProfile(profileData);
        setProfileForm(toFormData(profileData));
    }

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
            const response = await save(updates);
            if (response?.user) {
                onProfileUpdated?.(response.user);
                toast.success("Profils veiksmīgi atjaunināts!");
            } else {
                toast.error("Neizdevās atjaunināt profilu");
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Neizdevās atjaunināt profilu",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card>
            <div className="space-y-4">
                <FormHeader
                    title="Profila informācija"
                    action={
                        <ButtonFilled
                            onClick={handleProfileUpdate}
                            disabled={loading}
                            leftIcon={<Save size={16} />}
                        >
                            {loading ? "Saglabā..." : "Saglabāt"}
                        </ButtonFilled>
                    }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Lietotājvārds"
                        value={profileData.username}
                        readOnly={true}
                        className="bg-(--color-surface-alt) cursor-not-allowed"
                    />
                    <FieldGroup label="Autentifikācijas metode">
                        <div className="flex flex-wrap gap-2 mt-1">
                            {profileData.oauthProvider ? (
                                <Badge variant="success" size="sm">
                                    OAuth ({profileData.oauthProvider})
                                </Badge>
                            ) : (
                                <Badge variant="secondary" size="sm">
                                    Lokālā
                                </Badge>
                            )}
                        </div>
                    </FieldGroup>
                    <Input
                        label="E-pasts"
                        type="email"
                        value={profileForm.email}
                        onChange={(e) =>
                            setProfileForm((prev) => ({
                                ...prev,
                                email: e.target.value,
                            }))
                        }
                    />
                    <FieldGroup label="Lietotāja lomas">
                        <div className="flex flex-wrap gap-2 mt-1">
                            {profileData.roles.length > 0 ? (
                                profileData.roles.map((role, index) => (
                                    <Badge
                                        key={index}
                                        variant={
                                            role.toLowerCase() === "admin"
                                                ? "warning"
                                                : "default"
                                        }
                                        size="sm"
                                    >
                                        {role}
                                    </Badge>
                                ))
                            ) : (
                                <Badge variant="secondary" size="sm">
                                    Nav piešķirtas lomas
                                </Badge>
                            )}
                        </div>
                    </FieldGroup>
                    <Input
                        label="Vārds"
                        value={profileForm.name}
                        onChange={(e) =>
                            setProfileForm((prev) => ({
                                ...prev,
                                name: e.target.value,
                            }))
                        }
                    />
                    <Input
                        label="Uzvārds"
                        value={profileForm.surname}
                        onChange={(e) =>
                            setProfileForm((prev) => ({
                                ...prev,
                                surname: e.target.value,
                            }))
                        }
                    />
                </div>
            </div>
        </Card>
    );
};
