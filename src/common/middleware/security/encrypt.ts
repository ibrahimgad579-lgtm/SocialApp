import crypto from "node:crypto";
const ENCRYPTION_KEY = Buffer.from("xrdbujhnkmlsdftghjklsdfghjkxcvbn");
const IV_LENGTH = 16;

export function Encrypt(plainText: string): string {
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv( "aes-256-cbc", ENCRYPTION_KEY, iv );
    let encrypted: string = cipher.update(plainText, "utf8", "hex");

    encrypted += cipher.final("hex");

    return iv.toString("hex") + ":" + encrypted;
}

export function Decrypt(text: string): string {

    const [ivHex, encryptedText] = text.split(":") as [string, string];

    const iv = Buffer.from(ivHex, "hex");

    const decipher = crypto.createDecipheriv(  "aes-256-cbc",  ENCRYPTION_KEY, iv);

    let decrypted: string = decipher.update(encryptedText, "hex", "utf8");

    decrypted += decipher.final("utf8");

    return decrypted;
}