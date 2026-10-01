import { Renew, View, ViewOff } from "@carbon/icons-react";
import { ButtonCircle } from "@components/buttons/ButtonCircle";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { Input } from "@components/input/Input";
import { Modal } from "@components/modal/Modal";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
import { useUserApi } from "@api";
import { usePasswordGenerator } from "../../hooks/usePasswordGenerator";
import { IUser } from "../../interfaces/IUser";

export interface IUserPasswordChangeModal {
    user: IUser | null;
    onClose: () => void;
}

export const UserPasswordChangeModal = ({
    user,
    onClose,
}: IUserPasswordChangeModal) => {
    const { changePassword } = useUserApi();
    const { generatePassword } = usePasswordGenerator();

    const [newPassword, setNewPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleClose = useCallback(() => {
        setNewPassword("");
        setShowPassword(false);
        onClose();
    }, [onClose]);

    const handleGeneratePassword = () => {
        setNewPassword(generatePassword());
        setShowPassword(true);
    };

    const handlePasswordChange = useCallback(async () => {
        if (!user) return;

        const response = await changePassword(user, newPassword);
        if (!response) return;

        toast.success(response.message);
        handleClose();
    }, [user, changePassword, newPassword, handleClose]);

    return (
        <Modal isOpen={!!user} onClose={handleClose} title="Mainīt paroli">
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
                    {/* Input-tall box so the buttons centre on the field, not the label */}
                    <div className="flex items-center gap-1.5 h-(--input-height)">
                        <ButtonCircle
                            tooltip={{
                                tooltip: showPassword
                                    ? "Slēpt paroli"
                                    : "Rādīt paroli",
                            }}
                            onClick={() => setShowPassword((show) => !show)}
                        >
                            {showPassword ? (
                                <ViewOff size={16} />
                            ) : (
                                <View size={16} />
                            )}
                        </ButtonCircle>
                        <ButtonCircle
                            tooltip={{ tooltip: "Ģenerēt paroli" }}
                            onClick={handleGeneratePassword}
                        >
                            <Renew size={16} />
                        </ButtonCircle>
                    </div>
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
