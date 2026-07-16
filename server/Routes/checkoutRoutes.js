const express = require("express");
const router = express.Router();
const checkoutController = require("../controllers/checkoutController");
const verifyToken = require("../middlewares/auth.middleware");

router.post("/:userId", verifyToken, checkoutController.checkoutCart);
router.get("/kitchen-history/:kitchenId", verifyToken, checkoutController.getKitchenOrderHistory);
router.get("/history/:userId", verifyToken, checkoutController.getUserOrderHistory);


module.exports = router;
