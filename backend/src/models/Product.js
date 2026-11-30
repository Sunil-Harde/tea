import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    isVerifiedPurchase: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

const weightOptionSchema = new mongoose.Schema({
  weight: { type: String, required: true }, // e.g. "100g", "250g", "500g", "1kg"
  price: { type: Number, required: true },
  discountPrice: { type: Number, required: true },
  stock: { type: Number, default: 50 },
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide product name'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Please select a category'],
    },
    shortDescription: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    gallery: [
      {
        type: String,
      },
    ],
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    discountPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    weightOptions: [weightOptionSchema],
    defaultWeight: {
      type: String,
      default: '100 ml',
    },
    stock: {
      type: Number,
      required: true,
      default: 100,
    },
    sku: {
      type: String,
      unique: true,
      sparse: true,
    },
    rating: {
      type: Number,
      default: 4.8,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    reviews: [reviewSchema],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isBestSeller: {
      type: Boolean,
      default: false,
    },
    isCombo: {
      type: Boolean,
      default: false,
    },
    tags: [String],
    benefits: [String],
    ingredients: [String],
    brewingGuide: {
      temperature: { type: String, default: '85°C - 90°C' },
      brewTime: { type: String, default: '3-4 Minutes' },
      servings: { type: String, default: '1 tsp per cup (200ml)' },
      instructions: {
        type: String,
        default: 'Bring fresh water to a boil, let cool slightly, steep tea leaves for 3-4 minutes, strain and relish the golden aroma.',
      },
    },
    nutrition: {
      calories: { type: String, default: '2 kcal' },
      caffeine: { type: String, default: 'Low (15-20mg)' },
      antioxidants: { type: String, default: 'Rich in EGCG & Flavonoids' },
    },
  },
  {
    timestamps: true,
  }
);

export const Product = mongoose.model('Product', productSchema);
