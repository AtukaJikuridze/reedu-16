const { read, write } = require("../../utils/helper");

const getOrders = async (req, res) => {
  let { page = 1, take = 3 } = req.query;
  take > 4 ? (take = 4) : take;
  const data = await read("orders.json", true);
  res.json(data.slice((page - 1) * take, take * page));
};

const getOrderById = async (req, res) => {
  const { id } = req.params;
  const data = await read("orders.json", true);
  const product = data.find((p) => +p.id === +id);
  res.json(product || { error: "Product not found" });
};

const addOrder = async (req, res) => {
  const { id, quantity } = req.body;
  let data = await read("orders.json", true);

  const index = data.findIndex((p) => +p.id === +id);

  if (index === -1) return res.status(404).json({ error: "Product not found" });
  if (quantity > data[index].quantity)
    res.json(`Only ${data[index].quantity} item is aviable to sale`);
  if (quantity > 10) return res.json("Maximum Quantity is 10");
  if (+data[index].price * quantity > 500) res.json("Max Total Price is 500");

  const updatedQuantity = {
    ...data[index],
    quantity: data[index].quantity - quantity,
  };
  data[index] = updatedQuantity;

  await write("orders.json", data, true);
  res.json(updatedQuantity);
};

const editOrder = async (req, res) => {
  const { id } = req.params;
  const { name, price, status, quantity } = req.body;

  const data = await read("orders.json", true);
  const index = data.findIndex((p) => +p.id === +id);

  if (index === -1) return res.status(404).json({ error: "Product not found" });

  if (!name) return res.status(400).json({ error: "name is required." });
  if (price && price > 200)
    return res.status(400).json({ error: "price cannot exceed 200" });
  const updatedProduct = {
    ...data[index],
    name,
    price,
    status,
    quantity,
  };
  data[index] = updatedProduct;

  await write("orders.json", data, true);
  res.json(updatedProduct);
};

const deleteOrder = async (req, res) => {
  const { id } = req.params;
  const data = await read("orders.json", true);
  const findData = data.find((p) => +p.id === +id);
  if (!findData) res.json("User Not Found !!");
  const newData = data.filter((p) => +p.id !== +id);

  await write("orders.json", newData, true);
  res.json({ message: "orders deleted", data: newData });
};

module.exports = {
  getOrders,
  getOrderById,
  addOrder,
  editOrder,
  deleteOrder,
};
