const Product = require("../models/main");

const asyncHandler = require("../middleware/async-handler");
const CustomError = require("../middleware/custom-error");

const getAllProduct = asyncHandler(async (req, res) => {
  const { name, category } = req.query;
  let queryObject = {};

  if (name) {
    queryObject.name = { $regex: name, $options: "i" };
    console.log(name);
  }

  if (category) {
    queryObject.category = category;
  }

  console.log(queryObject);

  const products = await Product.find(queryObject).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    products,
    count: products.length,
  });
});

const createProduct = asyncHandler(async (req, res) => {
  // status
  //   stock > 5        → in-stock
  // 1 ≤ stock ≤ 5    → low-stock
  // stock = 0        → out-of-stock

  const { name, sku, category, quantity, price } = req.body;
  let status = "";
  if (quantity >= 1 && quantity <= 15) {
    status = "low-stock";
  } else if (quantity > 15) {
    status = "in-stock";
  } else {
    status = "out-of-stock";
  }

  const product = await Product.create({
    name,
    sku,
    category,
    quantity,
    price,
    status,
  });

  res.status(201).json({
    success: true,
    product,
  });
});

const getProduct = asyncHandler(async (req, res) => {
  const productId = req.params.id;

  const product = await Product.findById(productId);
  if (!product) {
    throw new CustomError(`No product with the ID ${productId}`, 404);
  }
  res.status(200).json({
    success: true,
    product,
  });
});

const updateProduct = asyncHandler(async (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    throw new CustomError("No data provided for update", 400);
  }

  const { id: productId } = req.params;

  const { name, sku, category, quantity, price } = req.body;
  let status = "";
  if (quantity >= 1 && quantity <= 15) {
    status = "low-stock";
  } else if (quantity > 15) {
    status = "in-stock";
  } else {
    status = "out-of-stock";
  }

  const product = await Product.findByIdAndUpdate(
    productId,
    { name, sku, category, quantity, price, status },
    {
      runValidators: true,
      returnDocument: "after",
    },
  );

  if (!product) {
    throw new CustomError(`No product with the ID ${productId}`, 404);
  }

  console.log("REQ BODY:", req.body);
  console.log("UPDATED PRODUCT:", product);

  res.status(200).json({
    success: true,
    product,
  });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const { id: productId } = req.params;
  const product = await Product.findByIdAndDelete(productId);

  if (!product) {
    throw new CustomError(`No product with the ID ${productId}`, 404);
  }

  res.status(204).send();
});

module.exports = {
  getAllProduct,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
