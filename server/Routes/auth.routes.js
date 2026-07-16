const express = require("express");
const router = express.Router();
const auth = require("../controllers/auth.controller");
const upload = require("../middlewares/upload.middleware");


// Register user (with profile image)
router.post(
  "/register/user",
  upload.fields([{ name: "profile_image", maxCount: 1 }]),
  auth.registerUser
);

// Register kitchen (with logo + banner)
router.post(
  "/register/kitchen",
  upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "banner", maxCount: 1 }
  ]),
  auth.registerKitchen
);

// Login for both user and kitchen
router.post("/login", auth.login);
router.post("/driver/register", auth.registerDriver);
router.post("/driver/login", auth.driverLogin);

module.exports = router;
