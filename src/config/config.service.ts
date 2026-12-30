import { config} from "dotenv";
import {resolve} from "node:path"
const NODE_ENV = process.env.NODE_ENV!

const envPath = {
    development : ".env.development",
    production : ".env.production"
}
config({path: resolve(envPath[NODE_ENV as keyof typeof envPath]) as string });

export const PORT = +process.env.PORT!
export const DB_URL = process.env.DB_URL!
export const REDIS_URL = process.env.REDIS_URL!
export const EMAIL = process.env.EMAIL!
export const PASSWORD = process.env.PASSWORD!
export const SECRET_KEY = process.env.SECRET_KEY!
