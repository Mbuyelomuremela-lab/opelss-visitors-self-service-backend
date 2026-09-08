import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

import { DATABASE_URL } from "./constants.js";

const adapter = new PrismaPg({
  connectionString: DATABASE_URL,
});

const prismClient = new PrismaClient({
  adapter,
});

export default prismClient;
