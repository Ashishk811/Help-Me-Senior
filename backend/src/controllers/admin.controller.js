import Student from "../models/Student.js";

export const seedStudents = async (req, res) => {
  try {
    if (req.headers["x-admin-key"] !== process.env.ADMIN_KEY)
      return res.status(403).json({ error: "Forbidden" });

    await Student.insertMany(req.body.students, { ordered: false });
    res.json({ inserted: req.body.students.length });
  } catch (e) {
    res.status(500).json({ error: "Failed to seed students" });
  }
};
