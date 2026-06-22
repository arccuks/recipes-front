import { DragEvent, useState } from "react";
import { toast } from "react-toastify";
import { CloudUpload } from "@carbon/icons-react";
import { Classname } from "../../utils/Classname";

export interface IFileUploader {
    handleFile: (file: File) => Promise<void>;
    releaseText?: string;
    placeholderText?: string;
    disabled?: boolean;
}

export const FileUploader = ({
    handleFile,
    releaseText = "Atlaid lai augšuplādētu",
    placeholderText = "Velc un nomet failu šeit vai Spied lai izvēlētos",
    disabled,
}: IFileUploader) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (event: DragEvent<HTMLLabelElement>) => {
        event.preventDefault();

        if (disabled) {
            return;
        }

        setIsDragging(true);
    };

    const handleDragLeave = () => {
        if (disabled) {
            return;
        }

        setIsDragging(false);
    };

    const validFileSize = (file: File): boolean => {
        const MAX_SIZE_MB = 10;
        if (file.size > MAX_SIZE_MB * 1024 * 1024) {
            toast.error(`Fails ir pārāks liels! Atļauti ${MAX_SIZE_MB}MB`);
            return false;
        }

        return true;
    };

    const processFile = async (file?: File) => {
        if (!file) {
            toast.error(`Nederīgs fails!`);
            return false;
        }

        if (validFileSize(file)) {
            await handleFile(file);
        }
    };

    const handleDrop = async (event: DragEvent<HTMLLabelElement>) => {
        event.preventDefault();

        if (disabled) {
            return;
        }

        setIsDragging(false);
        await processFile(event.dataTransfer.files[0]);
    };

    const handleFileChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        await processFile(event.target.files?.[0]);
    };

    const cn = new Classname();
    cn.add(
        `border-2 border-dashed border-[var(--color-input-border)]
        rounded-md text-center grow content-center bg-[var(--color-input-bg)] py-4 px-2 sm:py-2 sm:px-1`,
    );
    cn.add(
        "bg-[var(--color-input-bg-hover)] border-[var(--color-input-focus)]",
        isDragging,
    );
    cn.add(
        "cursor-not-allowed bg-[var(--color-input-bg-disabled)] text-[var(--color-text-disabled)]",
        !!disabled,
    );
    cn.add(
        "cursor-pointer hover:bg-[var(--color-input-bg-hover)] text-[var(--color-text-primary)]",
        !disabled,
    );

    return (
        <label
            className={cn.classname}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                disabled={disabled}
            />
            <span
                className={`flex items-center justify-center gap-2 text-sm font-medium ${
                    disabled
                        ? "text-(--color-text-disabled) cursor-not-allowed"
                        : "cursor-pointer"
                }`}
            >
                <CloudUpload size={20} />
                <span className="hidden sm:inline">
                    {isDragging ? releaseText : placeholderText}
                </span>
            </span>
        </label>
    );
};
