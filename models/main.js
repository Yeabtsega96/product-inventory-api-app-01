const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'name must provided'],
    trim: true
  }, 
  sku: {
    type: String,
    require: true,
    unique: true,
    trim: true
  }, 
  category: {
    type: String,
    enum: {
     values: ['electronics', 'clothing'],
     message: '{VALUE} is not supported',
    },
    required: true,
  }, 
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    required: true,
    default: 'normal',
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  }
});

module.exports = mongoose.model('Product', productSchema);