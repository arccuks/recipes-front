import { DragEvent, useState } from "react";
import { toast } from "react-toastify";
import { CloudUpload } from "@carbon/icons-react";
import { Classname } from "../../utils/Classname";

export interface IFileUploader {
    handleFiles: (files: File[]) => Promise<void>;
    releaseText?: string;
    placeholderText?: string;
    disabled?: boolean;
    multiple?: boolean;
    accept?: string;
}

export const FileUploader = ({
    handleFiles,
    releaseText = "Atlaid lai augšuplādētu",
    placeholderText = "Velc un nomet failu šeit vai Spied lai izvēlētos",
    disabled,
    multiple,
    accept,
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
            toast.error(
                `Fails "${file.name}" ir pārāks liels! Atļauti ${MAX_SIZE_MB}MB`,
            );
            return false;
        }

        return true;
    };

    const processFiles = async (fileList?: FileList | null) => {
        const files = Array.from(fileList ?? []);

        if (!files.length) {
            toast.error(`Nederīgs fails!`);
            return;
        }

        const validFiles = (multiple ? files : files.slice(0, 1)).filter(
            validFileSize,
        );

        if (!validFiles.length) {
            return;
        }

        await handleFiles(validFiles);
    };

    const handleDrop = async (event: DragEvent<HTMLLabelElement>) => {
        event.preventDefault();

        if (disabled) {
            return;
        }

        setIsDragging(false);
        await processFiles(event.dataTransfer.files);
    };

    const handleFileChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const input = event.target;

        await processFiles(input.files);

        // Allows picking the very same file again after it was removed.
        input.value = "";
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
                multiple={multiple}
                accept={accept}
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
