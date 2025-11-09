import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Student from "../models/Student.js";
import { signToken, verifyToken } from "../utils/jwt.js";

export const verify = (req, res) => {
  const { token } = req.params;
  try {
    const payload = verifyToken(token);
    res.json({ valid: true, payload });
  } catch {
    res.status(401).json({ valid: false, error: "Invalid or expired token" });
  }
};

export const signup = async (req, res) => {
  try {
    const { name, email, password, regNo, branch, passOutYear } = req.body;

    const exists = await User.findOne({ $or: [{ email }, { regNo }] });
    if (exists) return res.status(409).json({ error: "User already exists" });

    const student = await Student.findOne({ email, regNo, branch });
    if (!student)
      return res.status(403).json({ error: "Not found in college records" });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hash,
      regNo,
      branch,
      passOutYear,
    });

    const token = signToken(user);
    res.status(201).json({ token, user });
  } catch (e) {
    res.status(500).json({ error: "Signup failed" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const token = signToken(user);
    res.json({ token, user });
  } catch (e) {
    res.status(500).json({ error: "Login failed" });
  }
};
