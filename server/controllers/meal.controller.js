const pool = require("../config/db");

// ✅ CREATE MEAL
exports.createMeal = async (req, res) => {
  const {
    menu_id,
    name,
    description,
    price,
    calories,
    diet_type,
    available,
    kitchen_id
  } = req.body;

  const file = req.files?.image?.[0];
  const image_url = file ? "/uploads/" + file.filename : null;

  try {
    const result = await pool.query(
      `INSERT INTO meals (menu_id, name, description, image_url, price, calories, diet_type, available, kitchen_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        menu_id,
        name,
        description,
        image_url,
        price,
        calories,
        diet_type,
        available ?? true,
        kitchen_id
      ]
    );

    res.status(201).json({ message: "Meal created", meal: result.rows[0] });
  } catch (err) {
    console.error("Create meal error:", err.message);
    res.status(500).json({ error: "Failed to create meal" });
  }
};

// ✅ GET MEALS BY MENU
exports.getMealsByMenu = async (req, res) => {
  const { menuId } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM meals WHERE menu_id = $1 ORDER BY id DESC`,
      [menuId]
    );
    res.status(200).json({ meals: result.rows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch meals" });
  }
};

// ✅ UPDATE MEAL
exports.updateMeal = async (req, res) => {
  const { id } = req.params;
  const {
    name,
    description,
    price,
    calories,
    diet_type,
    available
  } = req.body;

  const file = req.files?.image?.[0];
  const image_url = file ? "/uploads/" + file.filename : null;

  try {
    const result = await pool.query(
      `UPDATE meals
       SET name = $1,
           description = $2,
           image_url = COALESCE($3, image_url),
           price = $4,
           calories = $5,
           diet_type = $6,
           available = $7
       WHERE id = $8
       RETURNING *`,
      [name, description, image_url, price, calories, diet_type, available, id]
    );

    res.status(200).json({ message: "Meal updated", meal: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to update meal" });
  }
};

// ✅ DELETE MEAL
exports.deleteMeal = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM meals WHERE id = $1", [id]);
    res.status(200).json({ message: "Meal deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete meal" });
  }
};

// ✅ GET ALL MEALS
exports.getAllMeals = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM meals ORDER BY id DESC");
    res.status(200).json({ meals: result.rows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch all meals" });
  }
};

// ✅ GET MEALS BY KITCHEN
exports.getMealsByKitchen = async (req, res) => {
  const { kitchenId } = req.params;

  try {
    const result = await pool.query(
      "SELECT * FROM meals WHERE kitchen_id = $1 ORDER BY id DESC",
      [kitchenId]
    );
    res.status(200).json({ meals: result.rows });
  } catch (err) {
    console.error("Get meals by kitchen error:", err.message);
    res.status(500).json({ error: "Failed to fetch meals for kitchen" });
  }
};
