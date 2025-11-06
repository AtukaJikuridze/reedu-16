const { Router } = require("express");
const ordersRouter = Router();

const {
  getOrderById,
  getOrders,
  addOrder,
  editOrder,
  deleteOrder,
} = require("./orders.service");

const isAdminMiddleware = require("../../middleware/isAdmin.middleware");
const isEditorMiddleware = require("../../middleware/isEditor.middleware");

ordersRouter.get("/", getOrders);
ordersRouter.get("/:id", getOrderById);
ordersRouter.post("/", addOrder);
ordersRouter.put("/:id", isAdminMiddleware, editOrder);
ordersRouter.delete("/:id", isAdminMiddleware, deleteOrder);

module.exports = ordersRouter;
