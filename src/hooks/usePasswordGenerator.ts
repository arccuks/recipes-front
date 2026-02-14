export const usePasswordGenerator = (length = 16) => {
    const generatePassword = () => {
        const chars =
            "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
        const array = new Uint32Array(length);
        crypto.getRandomValues(array);
        return Array.from(array, (val) => chars[val % chars.length]).join("");
    };

    return { generatePassword };
};
