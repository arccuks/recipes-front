import { Locked, User } from "@carbon/icons-react";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useProfileApi } from "@api";
import { IUserProfile } from "../../interfaces/IUserProfile";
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
    const { load } = useProfileApi();

    const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
    const [loading, setLoading] = useState(true);
    const [profileData, setProfileData] = useState<IUserProfile | null>(null);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        let cancelled = false;

        const loadProfileData = async () => {
            try {
                const response = await load();
                if (cancelled) {
                    return;
                }
                if (response) {
                    setProfileData(response);
                } else {
                    toast.error("Neizdevās ielādēt profila datus");
                }
            } catch (error) {
                if (cancelled) {
                    return;
                }
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Neizdevās ielādēt profila datus",
                );
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        void loadProfileData();

        return () => {
            cancelled = true;
        };
    }, [isOpen, load]);

    const handleModalClose = () => {
        setActiveTab("profile");
        setLoading(true);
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
