const bcrypt = require("bcrypt");
const pool = require("../config/db");
const generateToken = require("../utils/jwt");

// === USER REGISTER ===
exports.registerUser = async (req, res) => {
  const { username, email, password, first_name, last_name, address, phone } = req.body;

  const profileImage = req.files?.profile_image?.[0];
  const profile_image_url = profileImage ? "/uploads/" + profileImage.filename : null;

  try {
    if (!username || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const roleRes = await pool.query("SELECT id FROM roles WHERE name = 'user'");
    const role_id = roleRes.rows[0]?.id;

    if (!role_id) {
      return res.status(400).json({ error: "Role 'user' not found in database" });
    }

    const result = await pool.query(
      `INSERT INTO users (username, email, password, first_name, last_name, address, phone, profile_image_url, role_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, username, email, profile_image_url, address, phone`,
      [username, email, hashedPassword, first_name, last_name, address, phone, profile_image_url, role_id]
    );

    return res.status(201).json({
      message: "User registered",
      user: result.rows[0]
    });
  } catch (err) {
    console.error("User registration error:", err.message); 
    return res.status(500).json({ error: err.message });        
  }
};


// === KITCHEN REGISTER ===
exports.registerKitchen = async (req, res) => {
  const {
    username,
    email,
    password,
    kitchen_name,
    owner_name,
    location,
    description,
  } = req.body;

  const logo = req.files?.logo?.[0];
  const banner = req.files?.banner?.[0];

  const logo_url = logo ? "/uploads/" + logo.filename : null;
  const banner_url = banner ? "/uploads/" + banner.filename : null;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const roleRes = await pool.query("SELECT id FROM roles WHERE name = 'kitchen'");
    const role_id = roleRes.rows[0]?.id;

    if (!role_id) {
      return res.status(400).json({ error: "Role 'kitchen' not found in database" });
    }

    const result = await pool.query(
      `INSERT INTO kitchens 
        (username, email, password, kitchen_name, owner_name, location, description, logo_url, banner_url, role_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING id, username, email, logo_url, banner_url`,
      [username, email, hashedPassword, kitchen_name, owner_name, location, description, logo_url, banner_url, role_id]
    );

    res.status(201).json({ message: "Kitchen registered", kitchen: result.rows[0] });
  } catch (err) {
    console.error("Kitchen registration error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// === LOGIN ===
/* exports.login = async (req, res) => {
  const { email, password, role } = req.body;
  const table = role === "kitchen" ? "kitchens" : "users";

  try {
    const result = await pool.query(`SELECT * FROM ${table} WHERE email = $1`, [email]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Account not found" });
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const token = generateToken({
      id: user.id,
      role,
      email: user.email
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role,
        address: user.address,
        phone: user.phone
      }
    });

  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ error: "Login failed" });
  }
};
 */

// === LOGIN (user, kitchen, superadmin) ===
exports.login = async (req, res) => {
  const { email, password, role } = req.body;

  let table;
  if (role === "kitchen") {
    table = "kitchens";
  } else if (role === "superadmin") {
    table = "super_admins";
  } else {
    table = "users";
  }

  try {
    const result = await pool.query(`SELECT * FROM ${table} WHERE email = $1`, [email]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Account not found" });
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const token = generateToken({
      id: user.id,
      role,
      email: user.email
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        full_name: user.full_name || null,
        email: user.email,
        role,
        address: user.address || null, // only valid for 'users'
        phone: user.phone || null      // only valid for 'users'
      }
    });

  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ error: "Login failed" });
  }
};


exports.registerDriver = async (req, res) => {
  const { name, email, phone, password, city } = req.body;

  try {
    if (!name || !email || !password || !city) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(`
      INSERT INTO delivery_drivers (name, email, phone, password, city)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, name, email, phone, city
    `, [name, email, phone, hashedPassword, city]);

    res.status(201).json({
      message: "Driver registered successfully",
      driver: result.rows[0]
    });
  } catch (err) {
    console.error("Driver registration error:", err.message);
    res.status(500).json({ error: "Failed to register driver" });
  }
};


exports.driverLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      `SELECT * FROM delivery_drivers WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Driver not found" });
    }

    const driver = result.rows[0];

    const valid = await bcrypt.compare(password, driver.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const token = generateToken({
      id: driver.id,
      role: "driver",
      email: driver.email
    });

    res.status(200).json({
      message: "Login successful",
      token,
      driver: {
        id: driver.id,
        name: driver.name,
        email: driver.email,
        phone: driver.phone,
        city: driver.city
      }
      
    });
  } catch (err) {
    console.error("Driver login error:", err.message);
    res.status(500).json({ error: "Login failed" });
  }
};
