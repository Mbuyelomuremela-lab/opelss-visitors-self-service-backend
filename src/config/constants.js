import { config } from "dotenv";

config();

export const PORT = process.env.PORT;
export const DATABASE_URL = process.env.DATABASE_URL;
// Must be the same value as the main OPELSS app's VISITOR_ID_KEY: it is used
// to encrypt visitor ID numbers so the main app can decrypt them.
export const VISITOR_ID_KEY = process.env.VISITOR_ID_KEY;
