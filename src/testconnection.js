import prismClient from "./config/database.js";

async function findLabId() {
  const labId = await prismClient.labs.findFirst({
    where: {
      name: "Shongwe Teacher Centre",
    },
  });

  console.log(`Id: ${labId.id}`);
}

findLabId();
