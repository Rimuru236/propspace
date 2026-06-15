const mongoose = require('mongoose');

const PROPERTY_TYPES = ['Apartment', 'House', 'Studio'];
const LISTING_PURPOSES = ['rent', 'sale'];

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: 3,
      maxlength: 120,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    location: {
      city: {
        type: String,
        required: [true, 'City is required'],
        trim: true,
      },
      country: {
        type: String,
        required: [true, 'Country is required'],
        trim: true,
      },
    },
    propertyType: {
      type: String,
      required: true,
      enum: PROPERTY_TYPES,
    },
    listingPurpose: {
      type: String,
      enum: LISTING_PURPOSES,
      default: 'rent',
    },
    images: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.every((url) => typeof url === 'string'),
        message: 'Images must be an array of URL strings',
      },
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

// Indexes to support search/filter by city and price range
propertySchema.index({ 'location.city': 1 });
propertySchema.index({ price: 1 });

propertySchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('Property', propertySchema);
module.exports.PROPERTY_TYPES = PROPERTY_TYPES;
module.exports.LISTING_PURPOSES = LISTING_PURPOSES;
