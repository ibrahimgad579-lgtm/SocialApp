import { hashSync, compareSync } from "bcrypt";

export const Hash = (text: string, salt_rounds: number = 12) => {
    return hashSync(text, salt_rounds);
};

export const Compare = (text: string, cipherText: string) => {
    return compareSync(text, cipherText);
};