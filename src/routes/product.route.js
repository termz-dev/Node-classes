const express = require("express");

const {
  getAllProducts,
  createProduct,
  updateProduct,
  getSingleProduct,
  deleteProduct
} = require("../controller/product.controller");

const router = express.Router();

router.get("/", getAllProducts);


router.post("/", createProduct);

router.patch("/:id", updateProduct);

router.get("/:id", getSingleProduct);

router.delete("/:id", deleteProduct);
//commit

module.exports = router;
