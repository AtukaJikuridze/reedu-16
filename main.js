const express = require("express");
const apiRouter = require("./api/api");
const app = express();
app.use(express.json());

app.use("/api", apiRouter);
const PORT = 3030;

app.listen(PORT, () => {
  console.log(`Server Running on localhost:${PORT} - Port ${PORT}`);
});
