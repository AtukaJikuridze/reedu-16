module.exports = (req, res, next) => {
  const isAdmin = req.headers.admin;
  if (!isAdmin || isAdmin !== "admin123") {
    return res
      .status(403)
      .json({ message: "Only Admin have access on this request" });
  }
  next();
};
