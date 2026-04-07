import express from "express";
import admin from "../config/firebase.js";

const router = express.Router();

router.post("/auth", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: "No token provided ❌" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = await admin.auth().verifyIdToken(token);

    return res.status(200).json({
      success: true,
      message: "User authenticated ✅",
      user: {
        uid: decoded.uid,
        phone: decoded.phone_number,
      },
    });
  } catch (error) {
    console.error("Auth Error:", error);
    return res.status(401).json({
      success: false,
      error: "Unauthorized ❌",
    });
  }
});

export default router;
