import { DEVICE_ID_KEY } from "../constants/Keys";

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// crypto.randomUUID only exists in secure contexts, so fall back to
// getRandomValues - which plain http exposes too - and shape a v4 by hand.
const randomUuid = (): string => {
    if (typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }

    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
    bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 1

    const hex = Array.from(bytes, (byte) =>
        byte.toString(16).padStart(2, "0"),
    ).join("");

    return [
        hex.slice(0, 8),
        hex.slice(8, 12),
        hex.slice(12, 16),
        hex.slice(16, 20),
        hex.slice(20),
    ].join("-");
};

/**
 * Identifies this browser install to the backend so a re-login reuses its own
 * refresh-token row instead of stacking a new session on every login.
 *
 * Generated once and kept across logouts - it is install identity, not session
 * identity. The backend ignores anything that is not a canonical uuid, so a
 * corrupted value is replaced rather than sent.
 */
export const getDeviceId = (): string => {
    const stored = localStorage.getItem(DEVICE_ID_KEY);

    if (stored && UUID_PATTERN.test(stored)) {
        return stored;
    }

    const deviceId = randomUuid();
    localStorage.setItem(DEVICE_ID_KEY, deviceId);

    return deviceId;
};
