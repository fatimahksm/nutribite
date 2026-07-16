const express = require("express");
const router = express.Router();
const offerController = require("../controllers/offer.controller");
const verifyToken = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

//  Create offer (with image upload)
router.post(
  "/",
  verifyToken,
  upload.fields([{ name: "image", maxCount: 1 }]),
  offerController.createOffer
);

//  Get all offers by kitchen ID
router.get("/:kitchenId", verifyToken, offerController.getOffersByKitchen);

//  Update offer (optional image upload)
router.put(
  "/:id",
  verifyToken,
  upload.fields([{ name: "image", maxCount: 1 }]),
  offerController.updateOffer
);

//  Delete offer
router.delete("/:id", verifyToken, offerController.deleteOffer);

router.get("/", offerController.getAllOffers); //  Public route


module.exports = router;
