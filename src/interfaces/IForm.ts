import { ReactNode } from "react";

export interface IForm<T> {
    item: T;
    setItem: (value: React.SetStateAction<T | undefined>) => void;
    action: () => Promise<boolean>;
    header: ReactNode;
    disabledInputs?: boolean;
    /** True while the resource has a request in flight - blocks a second save. */
    loading?: boolean;
}
