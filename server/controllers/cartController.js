const pool = require("../config/db");

// Add to cart
exports.addToCart = async (req, res) => {
  const { user_id, meal_id, offer_id, quantity } = req.body;

  if (!meal_id && !offer_id) {
    return res.status(400).json({ error: "Either meal_id or offer_id is required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO cart (user_id, meal_id, offer_id, quantity)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [user_id, meal_id || null, offer_id || null, quantity]
    );
    res.status(201).json({ message: "Item added to cart", item: result.rows[0] });
  } catch (err) {
    console.error("Add to cart error:", err.message);
    res.status(500).json({ error: "Failed to add to cart" });
  }
};

// Get user cart
exports.getUserCart = async (req, res) => {
  const { userId } = req.params;
  try {
    const result = await pool.query(`
      SELECT
        c.id,
        c.user_id,
        c.meal_id,
        c.offer_id,
        c.quantity,
        c.added_at,
        m.name AS meal_name,
        m.price AS meal_price,
        m.image_url AS meal_image,
        o.title AS offer_title,
        o.price AS offer_price,
        o.image_url AS offer_image
      FROM cart c
      LEFT JOIN meals m ON c.meal_id = m.id
      LEFT JOIN offers o ON c.offer_id = o.id
      WHERE c.user_id = $1
    `, [userId]);

    res.status(200).json({ cart: result.rows });
  } catch (err) {
    console.error("Get cart error:", err.message);
    res.status(500).json({ error: "Failed to fetch cart" });
  }



};

// Delete cart item
exports.deleteCartItem = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM cart WHERE id = $1", [id]);
    res.status(200).json({ message: "Cart item deleted" });
  } catch (err) {
    console.error("Delete cart item error:", err.message);
    res.status(500).json({ error: "Failed to delete cart item" });
  }
};

// Update cart item quantity
exports.updateCartQuantity = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: "Quantity must be at least 1" });
  }

  try {
    const result = await pool.query(
      `UPDATE cart SET quantity = $1 WHERE id = $2 RETURNING *`,
      [quantity, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Cart item not found" });
    }

    res.status(200).json({ message: "Quantity updated", item: result.rows[0] });
  } catch (err) {
    console.error("Update cart item error:", err.message);
    res.status(500).json({ error: "Failed to update quantity" });
  }
};exports.getBusinessOrderHistory = async (req, res) => {
  const { kitchenId } = req.params;

  try {
    const result = await pool.query(`
      SELECT
        oi.id AS order_item_id,
        o.id AS order_id,
        o.created_at,
        oi.quantity,
        oi.price,

        u.username AS user_username,
        u.email AS user_email,

        m.id AS meal_id,
        m.name AS meal_name,
        m.image_url AS meal_image,

        f.id AS offer_id,
        f.title AS offer_title,
        f.image_url AS offer_image

      FROM order_items oi
      INNER JOIN orders o ON oi.order_id = o.id
      INNER JOIN users u ON o.user_id = u.id
      LEFT JOIN meals m ON oi.meal_id = m.id
      LEFT JOIN menus mn ON m.menu_id = mn.id
      LEFT JOIN offers f ON oi.offer_id = f.id

      WHERE mn.kitchen_id = $1 OR f.kitchen_id = $1
      ORDER BY o.created_at DESC
    `, [kitchenId]);

    res.status(200).json({ history: result.rows });
  } catch (err) {
    console.error("Failed to get business order history:", err.stack);
    res.status(500).json({ error: "Failed to get business order history" });
  }
};
