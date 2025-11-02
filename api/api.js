const { Router } = require("express");
const productsRouter = require("./products/products.route");

const apiRouter = Router();

apiRouter.use("/products", productsRouter);

apiRouter.get("/", (req, res) => {
  res.json("This is '/' api router");
});
module.exports = apiRouter;
