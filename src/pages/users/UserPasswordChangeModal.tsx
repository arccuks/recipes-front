import { Renew, View, ViewOff } from "@carbon/icons-react";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
import { ButtonCrudAction } from "@components/buttons/ButtonCrudAction";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { Input } from "@components/input/Input";
import { Modal } from "@components/modal/Modal";
import { IResponse } from "../../hooks/useApi";
import { usePasswordGenerator } from "../../hooks/usePasswordGenerator";
import { useRequestBuilder } from "../../hooks/useRequestBuilder";
import { IUser } from "../../interfaces/IUser";

export interface IUserPasswordChangeModal {
    user: IUser | null;
    onClose: () => void;
}

export const UserPasswordChangeModal = ({
    user,
    onClose,
}: IUserPasswordChangeModal) => {
    const { put, isErrorResponse } = useRequestBuilder();
    const { generatePassword } = usePasswordGenerator();

    const [newPassword, setNewPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleClose = () => {
        setNewPassword("");
        setShowPassword(false);
        onClose();
    };

    const handleGeneratePassword = () => {
        setNewPassword(generatePassword());
        setShowPassword(true);
    };

    const handlePasswordChange = useCallback(async () => {
        if (!user) return;

        const response = await put<IResponse>({
            body: JSON.stringify({ password: newPassword }),
            url: `user/${user.id}/password`,
        });

        if (!response) {
            toast.error("Paroles maiņas pieprasījums neizdevās!");
            return;
        }

        if (isErrorResponse(response)) {
            toast.error(response.message);
            return;
        }

        toast.success(response.message);
        handleClose();
    }, [user, newPassword, put, isErrorResponse]);

    return (
        <Modal
            isOpen={!!user}
            onClose={handleClose}
            title="Mainīt paroli"
        >
            <div className="p-6 space-y-4">
                <p className="text-(--color-text-secondary)">
                    {user?.name} {user?.surname}
                </p>
                <div className="flex items-end gap-2">
                    <Input
                        label="Jaunā parole"
                        type={showPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Ievadiet jauno paroli"
                        inputWrapperClass="flex-1"
                    />
                    <ButtonCrudAction
                        tooltip={{
                            tooltip: showPassword
                                ? "Slēpt paroli"
                                : "Rādīt paroli",
                        }}
                    >
                        {showPassword ? (
                            <ViewOff
                                size={20}
                                onClick={() => setShowPassword(false)}
                            />
                        ) : (
                            <View
                                size={20}
                                onClick={() => setShowPassword(true)}
                            />
                        )}
                    </ButtonCrudAction>
                    <ButtonCrudAction
                        tooltip={{ tooltip: "Ģenerēt paroli" }}
                    >
                        <Renew
                            size={20}
                            onClick={handleGeneratePassword}
                        />
                    </ButtonCrudAction>
                </div>
                <ButtonFilled
                    onClick={handlePasswordChange}
                    disabled={!newPassword}
                >
                    Mainīt paroli
                </ButtonFilled>
            </div>
        </Modal>
    );
};
