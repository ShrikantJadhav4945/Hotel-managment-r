import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, enum: ['hotel', 'gym', 'cafe'], required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  address: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  priceUnit: { type: String, enum: ['night', 'session', 'hour'], required: true },
  images: [{ type: String }],
  amenities: [{ type: String }],
  capacity: { type: Number, default: 1 },
  averageRating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export const Listing = mongoose.model('Listing', listingSchema);
