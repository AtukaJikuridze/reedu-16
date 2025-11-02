const { read, write } = require("../../utils/helper");

const getProducts = async (req, res) => {
  const data = await read("products.json", true);
  res.json(data);
};

const getProductsById = async (req, res) => {
  const { id } = req.params;
  const data = await read("products.json", true);
  const product = data.find((p) => +p.id === +id);
  res.json(product || { error: "Product not found" });
};
const addProduct = async (req, res) => {
  const { name, price, category, isExpire } = req.body;

  // Validate required fields
  if (!name) {
    return res.status(400).json({ error: "name is required." });
  }

  // Validate price limit
  if (price && price > 200) {
    return res.status(400).json({ error: "price cannot exceed 200" });
  }

  const data = await read("products.json", true);
  const lastId = data.length ? data[data.length - 1].id : 0;
  const newProduct = {
    id: lastId + 1,
    name,
    price,
    category,
    isExpire: !!isExpire,
  };

  const newData = [...data, newProduct];
  await write("products.json", newData, true);
  res.json(newProduct);
};
const editProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, category, isExpire } = req.body;

  const data = await read("products.json", true);
  const index = data.findIndex((p) => +p.id === +id);

  if (index === -1) return res.status(404).json({ error: "Product not found" });

  if (!name) return res.status(400).json({ error: "name is required." });
  if (price && price > 200)
    return res.status(400).json({ error: "price cannot exceed 200" });

  const updatedProduct = {
    ...data[index],
    name,
    price,
    category,
    isExpire: !!isExpire,
  };
  data[index] = updatedProduct;

  await write("products.json", data, true);
  res.json(updatedProduct);
};
const deleteProduct = async (req, res) => {
  const { id } = req.params;
  const data = await read("products.json", true);
  const findData = data.find((p) => +p.id === +id);
  if (!findData) res.json("User Not Found !!");
  const newData = data.filter((p) => +p.id !== +id);

  await write("products.json", newData, true);
  res.json({ message: "Product deleted", data: newData });
};

module.exports = {
  getProducts,
  getProductsById,
  addProduct,
  editProduct,
  deleteProduct,
};
