import { Locked, User } from "@carbon/icons-react";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { IUserProfile } from "../../interfaces/IUserProfile";
import { useUserProfileApi } from "../../services/userProfileService";
import { Alert } from "../alert";
import { Modal } from "../modal/Modal";
import { Spinner } from "../spinner";
import { ITab, Tabs } from "../tabs";
import { PasswordChangeForm } from "./PasswordChangeForm";
import { UserDataForm } from "./UserDataForm";

export interface IUserProfileModal {
    isOpen: boolean;
    onClose: () => void;
}

type ProfileTab = "profile" | "password";

export const UserProfileModal: React.FC<IUserProfileModal> = ({
    isOpen,
    onClose,
}) => {
    const { getUserProfile } = useUserProfileApi();

    const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
    const [loading, setLoading] = useState(false);
    const [profileData, setProfileData] = useState<IUserProfile | null>(null);

    const loadProfileData = useCallback(async () => {
        setLoading(true);
        try {
            const response = await getUserProfile();
            if (response?.data) {
                setProfileData(response.data);
            } else {
                toast.error("Neizdevās ielādēt profila datus");
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Neizdevās ielādēt profila datus",
            );
        } finally {
            setLoading(false);
        }
    }, [getUserProfile]);

    useEffect(() => {
        if (isOpen) {
            loadProfileData();
        }
    }, [isOpen, loadProfileData]);

    const handleModalClose = () => {
        setActiveTab("profile");
        onClose();
    };

    const tabs: ITab<ProfileTab>[] = profileData
        ? [
              {
                  id: "profile",
                  label: "Profils",
                  icon: <User size={16} />,
                  content: (
                      <UserDataForm
                          profileData={profileData}
                          onProfileUpdated={setProfileData}
                      />
                  ),
              },
              {
                  id: "password",
                  label: "Parole",
                  icon: <Locked size={16} />,
                  disabled: !!profileData.oauthProvider,
                  content: (
                      <PasswordChangeForm
                          oauthProvider={profileData.oauthProvider ?? undefined}
                      />
                  ),
              },
          ]
        : [];

    const modalContent = () => {
        if (loading) {
            return (
                <Spinner
                    size="2rem"
                    text="Ielādē profila datus..."
                    className="py-8"
                />
            );
        }

        if (!profileData) {
            return (
                <Alert variant="warning">Neizdevās ielādēt profila datus</Alert>
            );
        }

        return (
            <Tabs<ProfileTab>
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />
        );
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleModalClose}
            title="Lietotāja profils"
            maxWidth="max-w-2xl"
        >
            <div className="p-6">{modalContent()}</div>
        </Modal>
    );
};
