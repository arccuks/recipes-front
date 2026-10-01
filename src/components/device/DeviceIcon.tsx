import { Devices } from "@carbon/icons-react";
import { IconType } from "react-icons";
import {
    FaAndroid,
    FaApple,
    FaChrome,
    FaLinux,
    FaUbuntu,
    FaWindows,
} from "react-icons/fa";

// Matched against the OS name the backend puts first in the device string
// ("Windows 10 - Chrome"), as reported by ua-parser-js.
const osIcons: [prefix: string, icon: IconType][] = [
    ["windows", FaWindows],
    ["android", FaAndroid],
    ["ios", FaApple],
    ["macos", FaApple],
    ["mac os", FaApple],
    ["ubuntu", FaUbuntu],
    ["linux", FaLinux],
    ["chrom", FaChrome],
];

interface DeviceIconProps {
    device: string | null | undefined;
    size?: number;
}

export const DeviceIcon = ({ device, size = 16 }: DeviceIconProps) => {
    const name = device?.toLowerCase() ?? "";
    const Icon =
        osIcons.find(([prefix]) => name.startsWith(prefix))?.[1] ?? Devices;

    return <Icon size={size} className="shrink-0" aria-hidden />;
};
