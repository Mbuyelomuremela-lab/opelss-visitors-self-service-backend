import findLabId from "../utilitis/vistors.js";
import prismClient from "../config/database.js";
import { VISITOR_ID_KEY } from "../config/constants.js";
import { encryptIdNumber, validateVisitor } from "../utilitis/identity.js";

export async function logVisitor(req, res) {
  try {
    const { errors, data } = validateVisitor(req.body ?? {});
    if (errors) {
      return res.status(400).json({
        message: `Please fix: ${Object.values(errors).join(" ")}`,
        errors,
      });
    }

    // get the lab id using the lab name
    const lab_id = await findLabId(req.body.lab_name);

    if (!lab_id) {
      return res.status(404).json({
        message: "Lab not found",
      });
    }

    // YYYY-MM-dd
    const todayDate = new Date();
    const year = todayDate.getFullYear();
    const month = String(todayDate.getMonth() + 1).padStart(2, "0");
    const day = String(todayDate.getDate()).padStart(2, "0");

    const dateString = `${year}-${month}-${day}`;

    const { id_number, ...fields } = data;

    //register the user
    const response = await prismClient.visitors.create({
      data: {
        ...fields,
        id_number_encrypted: id_number ? encryptIdNumber(id_number, VISITOR_ID_KEY) : null,
        visit_date: new Date(dateString),
        lab_id,
      },
      // never send the encrypted ID back to the browser
      select: { id: true, visitor_name: true, category: true, visit_date: true },
    });

    res.status(201).json({ message: "successfully registered!", response });
  } catch (error) {
    console.error("Error logging visitor:", error);
    res
      .status(500)
      .json({ message: "Failed to log visitor", error: error.message });
  }
}

/*
  {
  "visitor_name": "Visitor 1",
  "category": "UNISA Student",
  "purpose": "Assistance with applications",
  "lab_name": "Maphumulo Teacher Centre",
  "student_number": "67788108",
  "id_number": "0503150123084",
  "cellphone_number": ""
  }
  */
