const { Router } = require("express");
const ordersRouter = require("./orders/orders.route");
const apiRouter = Router();

apiRouter.use("/orders", ordersRouter);

apiRouter.get("/", (req, res) => {
  res.json("This is '/' api router");
});
module.exports = apiRouter;
