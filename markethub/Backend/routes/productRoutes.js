const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploads");

// استيراد الـ Controllers مرة واحدة فقط
const {
  getProducts,
  getProduct,
  getSellerProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
} = require("../controllers/productController");

// ==========================================
// 1. Search Route (لازم يكون فوق الـ /:id)
// ==========================================
router.get("/search", searchProducts);

// ==========================================
// 2. Public Routes
// ==========================================
router.get("/", getProducts);
router.get("/:id", getProduct);

// ==========================================
// 3. Seller Protected Routes
// ==========================================
router.get("/seller", auth, getSellerProducts);

router.post(
  "/",
  auth,
  upload.single("image"),
  createProduct
);

router.put(
  "/:id",
  auth,
  upload.single("image"),
  updateProduct
);

router.delete(
  "/:id",
  auth,
  deleteProduct
);

module.exports = router;