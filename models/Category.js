const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name:  { type: String, required: true, unique: true },
  slug:  { type: String, required: true, unique: true },
  image: { type: String, default: '' }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

categorySchema.virtual('id').get(function () { return this._id.toHexString(); });

module.exports = mongoose.model('Category', categorySchema);
