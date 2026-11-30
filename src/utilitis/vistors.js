import prismClient from "../config/database.js";

async function findLabId(lab_name) {
  const lab = await prismClient.labs.findFirst({
    where: {
      name: lab_name,
    },
  });

  return lab?.id ?? null;
}

export default findLabId;
