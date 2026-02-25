
const asyncHandler = require('../middleware/async-handler');

const getAllProduct = asyncHandler(async (req, res) => {
  await res.status(200).json({ products: 'All products coming soon...'});
})

const createProduct = asyncHandler(async (req, res) => {
  await res.status(200).json({ message: 'product created'});
})

const getProduct = asyncHandler(async (req, res) => {
  await res.status(200).json({ product: 'A single product'});
})

const updateProduct = asyncHandler(async (req, res) => {
  await res.status(200).json({ message: 'product updated'});
})

const deleteProduct = asyncHandler(async (req, res) => {
  await res.status(200).json({ message: 'product deleted'});
})

module.exports = {
  getAllProduct,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
}