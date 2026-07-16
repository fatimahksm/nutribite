const express = require("express");
const router = express.Router();
const controller = require("../controllers/superAdminController"); 

// ===== USERS =====
router.get("/users", controller.getAllUsers);
router.get("/users/:id", controller.getUserById);
router.delete("/users/:id", controller.deleteUser);

// ===== KITCHENS =====
router.get("/kitchens", controller.getAllKitchens);
router.get("/kitchens/:id", controller.getKitchenById);
router.delete("/kitchens/:id", controller.deleteKitchen);

// ===== MEALS =====
router.get("/meals", controller.getAllMeals);
router.get("/meals/:id", controller.getMealById);
router.delete("/meals/:id", controller.deleteMeal);

// ===== OFFERS =====
router.get("/offers", controller.getAllOffers);
router.get("/offers/:id", controller.getOfferById);
router.delete("/offers/:id", controller.deleteOffer);

// ===== ORDERS =====
router.get("/orders", controller.getAllOrders);
router.get("/orders/:id", controller.getOrderById);
router.delete("/orders/:id", controller.deleteOrder);

// ===== DELIVERIES =====
router.get("/deliveries", controller.getAllDeliveries);
router.get("/deliveries/:id", controller.getDeliveryById);
router.delete("/deliveries/:id", controller.deleteDelivery);

// ===== ANALYTICS =====
router.get("/analytics", controller.getPlatformAnalytics);

module.exports = router;
