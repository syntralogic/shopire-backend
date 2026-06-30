const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, default: '' },
  price:       { type: Number, required: true, min: 0 },
  old_price:   { type: Number, default: null },
  image:       { type: String, default: '' },
  category:    { type: String, default: '' },   // flat category name/slug, matches frontend
  category_name: { type: String, default: '' },
  brand:       { type: String, default: '' },
  badge:       { type: String, default: '' },
  stock:       { type: Number, default: 0, min: 0 },
  rating:      { type: Number, default: 0 },
  reviews:     { type: Number, default: 0 },
  featured:    { type: Boolean, default: false }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

productSchema.virtual('id').get(function () { return this._id.toHexString(); });

// keep category_name in sync with category for product-detail.js usage
productSchema.pre('save', function (next) {
  if (!this.category_name) this.category_name = this.category;
  next();
});

module.exports = mongoose.model('Product', productSchema);
