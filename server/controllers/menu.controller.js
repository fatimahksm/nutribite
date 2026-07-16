const pool = require("../config/db");

// ✅ CREATE MENU
exports.createMenu = async (req, res) => {
  const { kitchen_id, title, description } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO menus (kitchen_id, title, description, created_at)
       VALUES ($1, $2, $3, NOW()) RETURNING *`,
      [kitchen_id, title, description]
    );
    res.status(201).json({ message: "Menu created", menu: result.rows[0] });
  } catch (err) {
    console.error("Menu creation error:", err.message);
    res.status(500).json({ error: "Failed to create menu" });
  }
};

// ✅ GET MENUS BY KITCHEN ID
exports.getMenusByKitchen = async (req, res) => {
  const { kitchenId } = req.params;

  try {
    const result = await pool.query(
      "SELECT * FROM menus WHERE kitchen_id = $1 ORDER BY created_at DESC",
      [kitchenId]
    );
    res.status(200).json({ menus: result.rows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch menus" });
  }
};

// ✅ UPDATE MENU
exports.updateMenu = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  try {
    const result = await pool.query(
      `UPDATE menus SET title = $1, description = $2 WHERE id = $3 RETURNING *`,
      [title, description, id]
    );
    res.status(200).json({ message: "Menu updated", menu: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to update menu" });
  }
};

// ✅ DELETE MENU
exports.deleteMenu = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM menus WHERE id = $1", [id]);
    res.status(200).json({ message: "Menu deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete menu" });
  }
};
