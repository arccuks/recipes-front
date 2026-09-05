import { ReactNode } from "react";

export interface IForm<T> {
    item: T;
    setItem: (value: React.SetStateAction<T | undefined>) => void;
    /**
     * Saves the record and reports whether it worked. The page decides what a
     * success leads to - add pages continue on the new record's edit page - so
     * the form only has to stay put when this resolves false.
     */
    action: () => Promise<boolean>;
    header: ReactNode;
    disabledInputs?: boolean;
    /** True while the resource has a request in flight - blocks a second save. */
    loading: boolean;
}
