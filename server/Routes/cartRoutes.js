const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const verifyToken = require("../middlewares/auth.middleware");

router.post("/", verifyToken, cartController.addToCart);
router.get("/:userId", verifyToken, cartController.getUserCart);
router.delete("/:id", verifyToken, cartController.deleteCartItem);
router.put("/:id", verifyToken, cartController.updateCartQuantity);
router.get("/business/:kitchenId/analytics", verifyToken, cartController.getBusinessOrderHistory);


module.exports = router;
