const express = require("express");
const router = express.Router();
const mealController = require("../controllers/meal.controller");
const verifyToken = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

// ✅ Get all meals by kitchen (must be before `/:menuId`)
router.get("/kitchen/:kitchenId", mealController.getMealsByKitchen);

// ✅ Get all meals
router.get("/", mealController.getAllMeals);

// ✅ Get all meals for a specific menu
router.get("/:menuId", mealController.getMealsByMenu);

// ✅ Create a meal (with image upload)
router.post(
  "/",
  verifyToken,
  upload.fields([{ name: "image", maxCount: 1 }]),
  mealController.createMeal
);

// ✅ Update a meal (with optional image upload)
router.put(
  "/:id",
  verifyToken,
  upload.fields([{ name: "image", maxCount: 1 }]),
  mealController.updateMeal
);

// ✅ Delete a meal
router.delete("/:id", verifyToken, mealController.deleteMeal);

module.exports = router;
