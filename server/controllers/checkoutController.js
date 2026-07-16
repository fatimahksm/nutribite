const pool = require("../config/db");

exports.checkoutCart = async (req, res) => {
  const { userId } = req.params;
  const { delivery } = req.body;
  const { address, phone, instructions, city } = delivery || {};

  try {
    const cartItems = await pool.query("SELECT * FROM cart WHERE user_id = $1", [userId]);
    if (cartItems.rows.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalPrice = 0;
    const enrichedItems = [];

    for (const item of cartItems.rows) {
      let price = 0;
      if (item.offer_id) {
        const offer = await pool.query("SELECT price FROM offers WHERE id = $1", [item.offer_id]);
        price = offer.rows[0]?.price || 0;
      } else if (item.meal_id) {
        const meal = await pool.query("SELECT price FROM meals WHERE id = $1", [item.meal_id]);
        price = meal.rows[0]?.price || 0;
      }
      totalPrice += price * item.quantity;
      enrichedItems.push({ ...item, price });
    }

    const orderRes = await pool.query(
      "INSERT INTO orders (user_id, total_price) VALUES ($1, $2) RETURNING id",
      [userId, totalPrice]
    );

    const orderId = orderRes.rows[0].id;

    for (const item of enrichedItems) {
      await pool.query(
        `INSERT INTO order_items (order_id, meal_id, offer_id, quantity, price)
         VALUES ($1, $2, $3, $4, $5)`,
        [orderId, item.meal_id || null, item.offer_id || null, item.quantity, item.price]
      );
    }

    await pool.query("DELETE FROM cart WHERE user_id = $1", [userId]);

    const finalCity = city || (await pool.query("SELECT city FROM users WHERE id = $1", [userId])).rows[0]?.city || "Unspecified";

    await pool.query(`
      INSERT INTO deliveries (order_id, address, phone, instructions, city, status)
      VALUES ($1, $2, $3, $4, $5, 'pending')
    `, [
      orderId,
      address || 'Unknown',
      phone || '',
      instructions || '',
      finalCity
    ]);

    res.status(200).json({ message: "Checkout complete", orderId });

  } catch (err) {
    console.error("Checkout error:", err.message);
    res.status(500).json({ error: "Checkout failed" });
  }
};

exports.getKitchenOrderHistory = async (req, res) => {
  const { kitchenId } = req.params;

  try {
    const result = await pool.query(`
      SELECT
        o.id AS order_id,
        o.user_id,
        o.total_price,
        o.created_at,
        oi.meal_id,
        oi.offer_id,
        oi.quantity,
        oi.price,
        m.name AS meal_name,
        o2.title AS offer_title
      FROM orders o
      JOIN order_items oi ON oi.order_id = o.id
      LEFT JOIN meals m ON m.id = oi.meal_id
      LEFT JOIN offers o2 ON o2.id = oi.offer_id
      WHERE m.kitchen_id = $1 OR o2.kitchen_id = $1
      ORDER BY o.created_at DESC
    `, [kitchenId]);

    res.status(200).json({ history: result.rows });
  } catch (err) {
    console.error("Kitchen order history error:", err.message);
    res.status(500).json({ error: "Failed to fetch order history" });
  }
};

// GET /api/checkout/history/:userId
exports.getUserOrderHistory = async (req, res) => {
  const { userId } = req.params;

  try {
    const result = await pool.query(`
      SELECT 
        o.id AS order_id,
        o.created_at,
        oi.quantity,
        oi.price,
        m.name AS meal_name,
        o2.title AS offer_title
      FROM orders o
      JOIN order_items oi ON oi.order_id = o.id
      LEFT JOIN meals m ON oi.meal_id = m.id
      LEFT JOIN offers o2 ON oi.offer_id = o2.id
      WHERE o.user_id = $1
        AND o.created_at >= NOW() - INTERVAL '30 days'
      ORDER BY o.created_at DESC
    `, [userId]);

    res.status(200).json({ history: result.rows });
  } catch (err) {
    console.error("User order history error:", err.message);
    res.status(500).json({ error: "Failed to fetch user order history" });
  }
};



