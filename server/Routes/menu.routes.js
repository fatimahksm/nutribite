const express = require("express");
const router = express.Router();
const menuController = require("../controllers/menu.controller");
const verifyToken = require("../middlewares/auth.middleware");

// CREATE menu
router.post("/", verifyToken, menuController.createMenu);

// GET menus by kitchen
router.get("/:kitchenId", menuController.getMenusByKitchen);

// UPDATE menu
router.put("/:id", verifyToken, menuController.updateMenu);

//  GET menus by kitchen
router.get("/kitchen/:kitchenId", menuController.getMenusByKitchen);

// DELETE menu
router.delete("/:id", verifyToken, menuController.deleteMenu);

module.exports = router;
