const express = require("express");
const router = express.Router();
const deliveryController = require("../controllers/delivery.controller");
const verifyToken = require("../middlewares/auth.middleware");

//  Routes for Super Admin Delivery Management

//  Get all deliveries
router.get("/", verifyToken, deliveryController.getAllDeliveries);

//  Get delivery details by ID
router.get("/:id/details", verifyToken, deliveryController.getDeliveryDetails);

//  Create new delivery manually (if needed)
router.post("/", verifyToken, deliveryController.createDelivery);

// Update delivery status (e.g., delivered, failed, in-transit)
router.put("/:id/status", verifyToken, deliveryController.updateDeliveryStatus);

//  Delete delivery
router.delete("/:id", verifyToken, deliveryController.deleteDelivery);

//  Get all delivery drivers (required for assignment screen)
router.get("/drivers", verifyToken, deliveryController.getDrivers);

//  Assign order to driver
router.post("/assign", verifyToken, deliveryController.assignDelivery);

//  NEW: Get available deliveries by city (for drivers)
router.get("/available", verifyToken, deliveryController.getAvailableDeliveriesByDriver);


//  NEW: Driver accepts a delivery (if pending)
router.put("/accept/:id", verifyToken, deliveryController.acceptDelivery);

module.exports = router;
