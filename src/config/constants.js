import { config } from "dotenv";

config();

export const PORT = process.env.PORT;
export const DATABASE_URL = process.env.DATABASE_URL;
// Must be the same value as the main OPELSS app's SECRET_KEY: it is used to
// encrypt visitor ID numbers so the main app can decrypt them.
export const SECRET_KEY = process.env.SECRET_KEY;
