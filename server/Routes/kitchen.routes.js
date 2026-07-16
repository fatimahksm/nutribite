const express = require("express");
const router = express.Router();
const kitchenController = require("../controllers/kitchen.controller");
const verifyToken = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

// GET all kitchens (public)
router.get("/", kitchenController.getAllKitchens);

// GET single kitchen by ID
router.get("/:id", kitchenController.getKitchenById);

// ✅ GET stats for a specific kitchen
router.get("/:id/stats", kitchenController.getKitchenDashboardStats);

// UPDATE kitchen (with image upload)
router.put(
  "/:id",
  upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "banner", maxCount: 1 }
  ]),
  kitchenController.updateKitchen
);

module.exports = router;
