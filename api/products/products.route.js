const { Router } = require("express");
const productsRouter = Router();
const { read, write } = require("../../utils/helper");
const {
  getProducts,
  getProductsById,
  addProduct,
  editProduct,
  deleteProduct,
} = require("./products.service");
const isAdminMiddleware = require("../../middleware/isAdmin.middleware");
const isEditorMiddleware = require("../../middleware/isEditor.middleware");

productsRouter.get("/", getProducts);

productsRouter.get("/:id", getProductsById);

productsRouter.post("/", addProduct);

productsRouter.put("/:id", isEditorMiddleware, editProduct);

productsRouter.delete("/:id", isAdminMiddleware, deleteProduct);

module.exports = productsRouter;
