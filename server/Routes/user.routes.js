const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const verifyToken = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

router.get("/:id", verifyToken, userController.getUserById);
router.put("/:id", verifyToken, upload.fields([{ name: "image", maxCount: 1 }]), userController.updateUser);

module.exports = router;
