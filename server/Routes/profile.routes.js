const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const verifyToken = require("../middlewares/auth.middleware"); // ✅ correct path

router.get("/me", verifyToken, async (req, res) => {
  const { id, role } = req.user;

  try {
    let data;
    if (role === "user") {
      const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
      data = result.rows[0];
    } else if (role === "kitchen") {
      const result = await pool.query("SELECT * FROM kitchens WHERE id = $1", [id]);
      data = result.rows[0];
    } else {
      return res.status(400).json({ error: "Unsupported role" });
    }

    if (!data) return res.status(404).json({ error: "Profile not found" });

    res.status(200).json({
      message: "Profile loaded",
      role,
      profile: data,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to load profile" });
  }
});

module.exports = router;
