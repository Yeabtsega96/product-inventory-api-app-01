const Product = require("../models/main");

const asyncHandler = require("../middleware/async-handler");
const CustomError = require("../middleware/custom-error");

const getAllProduct = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  if (products.length === 0) {
    throw new CustomError("product not found, create one", 404);
  }
  res.status(200).json({
    success: true,
    count: products.length,
    products,
    count: products.length,
  });
});

const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);

  res.status(201).json({
    success: true,
    product,
  });
});

const getProduct = asyncHandler(async (req, res) => {
  const productId = req.params.id;
  console.log(productId);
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
  const { id: productId } = req.params;
  const product = await Product.findByIdAndUpdate(productId, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new CustomError(`No product with the ID ${productId}`, 404);
  }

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

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully',
  });
});

module.exports = {
  getAllProduct,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
