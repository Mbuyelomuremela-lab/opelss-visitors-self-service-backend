import findLabId from "../utilitis/vistors.js";
import prismClient from "../config/database.js";

export async function logVisitor(req, res) {
  try {
    const {
      visitor_name,
      category,
      purpose,
      student_number,
      cellphone_number,
      lab_name,
    } = req.body;
    // get the lab id using the lab name
    const lab_id = await findLabId(lab_name);

    if (!lab_id) {
      return res.status(404).json({
        message: "Lab not found",
      });
    }

    //check if user has not registered for that day

    // YYYY-MM-dd
    const todayDate = new Date();
    const year = todayDate.getFullYear();
    const month = String(todayDate.getMonth() + 1).padStart(2, "0");
    const day = String(todayDate.getDate()).padStart(2, "0");

    const dateString = `${year}-${month}-${day}`;

    const data = {
      visitor_name,
      category,
      purpose,
      visit_date: new Date(dateString),
      student_number: category === "UNISA Student" ? student_number : null,
      cellphone_number: category !== "UNISA Student" ? cellphone_number : null,
      lab_id,
    };

    //register the user
    const response = await prismClient.visitors.create({
      data,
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
  "visit_date": "2026-09-08",
  "lab_id": 29,
  "student_number": "67788108",
  "cellphone_number": ""
  }         
  */
