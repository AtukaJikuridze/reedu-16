module.exports = (req, res, next) => {
  const isEditor = req.headers.editor;
  if (!isEditor || isEditor !== "editor123") {
    return res
      .status(403)
      .json({ message: "Only Edtior have access on this request" });
  }
  next();
};
