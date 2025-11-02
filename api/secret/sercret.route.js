const { Router } = require("express");
const sercretRoute = Router();

const SECRET_KEY = "mysecret123";

function authenticate(req, res, next) {
  const token = req.headers.authorization;
  if (token === `Bearer ${SECRET_KEY}`) {
    next();
  } else {
    res.status(403).json({ error: "Access denied: invalid or missing token" });
  }
}

sercretRoute.get("/secret/products", authenticate, async (req, res) => {
  const data = await read("products.json", true);
  res.json({ message: "Welcome to the secret route!", data });
});

module.exports = productsRouter;
