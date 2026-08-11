const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

// ضيفي cancelOrder هنا مع باقي الدوال المستوردة
const {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder, // <--- تأكدي إن دي مكتوبة هنا!
} = require("../controllers/orderController");

// باقي الأكواد والـ Routes...
router.put("/:id/cancel", auth, cancelOrder);

module.exports = router;