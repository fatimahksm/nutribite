const pool = require("../config/db");

// GET /api/users/:id
exports.getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `SELECT id, username, email, first_name, last_name, profile_image_url
       FROM users WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({ user: result.rows[0] });
  } catch (err) {
    console.error("Error fetching user:", err.message);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

// PUT /api/users/:id
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, username, email } = req.body;
  const profileImage = req.files?.image?.[0];
  const profile_image_url = profileImage ? "/uploads/" + profileImage.filename : null;

  try {
    const result = await pool.query(
      `UPDATE users SET
        first_name = $1,
        last_name = $2,
        username = $3,
        email = $4,
        profile_image_url = COALESCE($5, profile_image_url)
       WHERE id = $6
       RETURNING id, username, email, first_name, last_name, profile_image_url`,
      [first_name, last_name, username, email, profile_image_url, id]
    );

    res.status(200).json({
      message: "User updated successfully",
      user: result.rows[0]
    });
  } catch (err) {
    console.error("Update user error:", err.message);
    res.status(500).json({ error: "Failed to update user" });
  }
};
