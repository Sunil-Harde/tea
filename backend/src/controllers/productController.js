import { Product } from '../models/Product.js';
import { Category } from '../models/Category.js';

/**
 * @desc    Get all products with filters, sorting, search, pagination
 * @route   GET /api/products
 * @access  Public
 */
export const getProducts = async (req, res) => {
  try {
    const {
      keyword,
      category,
      minPrice,
      maxPrice,
      rating,
      sort,
      isFeatured,
      isBestSeller,
      isCombo,
      page = 1,
      limit = 24,
    } = req.query;

    const query = {};

    // Search filter
    if (keyword) {
      query.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { shortDescription: { $regex: keyword, $options: 'i' } },
        { tags: { $in: [new RegExp(keyword, 'i')] } },
      ];
    }

    // Category filter
    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (cat) {
        query.category = cat._id;
      }
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.discountPrice = {};
      if (minPrice) query.discountPrice.$gte = Number(minPrice);
      if (maxPrice) query.discountPrice.$lte = Number(maxPrice);
    }

    // Rating filter
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    // Boolean flags
    if (isFeatured === 'true') query.isFeatured = true;
    if (isBestSeller === 'true') query.isBestSeller = true;
    if (isCombo === 'true') query.isCombo = true;

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'price-asc') sortOption = { discountPrice: 1 };
    else if (sort === 'price-desc') sortOption = { discountPrice: -1 };
    else if (sort === 'rating') sortOption = { rating: -1 };
    else if (sort === 'popular') sortOption = { numReviews: -1, rating: -1 };

    const skip = (Number(page) - 1) * Number(limit);

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate('category', 'name slug')
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    return res.json({
      success: true,
      count: products.length,
      total,
      pages: Math.ceil(total / Number(limit)),
      page: Number(page),
      data: products,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get single product by slug with related products
 * @route   GET /api/products/slug/:slug
 * @access  Public
 */
export const getProductBySlug = async (req, res) => {
  try {
    const slug = req.params.slug;
    // Support aliases seamlessly
    const slugVariants = [
      slug,
      slug.replace('-banana', ''),
      slug.replace('brown-bread-', ''),
      slug.replace('peanut-butter-', 'peanut-butter-banana-'),
      slug.replace('-with-jaggery-', '-jaggery-'),
      slug.replace('-jaggery-', '-with-jaggery-'),
      slug.replace('fresh-healthy-salad', 'fresh-salad'),
      slug.replace('fresh-salad', 'fresh-healthy-salad'),
    ];

    const product = await Product.findOne({ slug: { $in: slugVariants } }).populate('category', 'name slug');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Fetch related products from same category
    const relatedProducts = await Product.find({
      category: product.category._id,
      _id: { $ne: product._id },
    })
      .limit(4)
      .select('name slug images price discountPrice rating numReviews isBestSeller');

    return res.json({
      success: true,
      data: product,
      related: relatedProducts,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get Best Seller products
 * @route   GET /api/products/best-sellers
 * @access  Public
 */
export const getBestSellers = async (req, res) => {
  try {
    const products = await Product.find({ isBestSeller: true })
      .populate('category', 'name slug')
      .limit(8);

    return res.json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get Combo Offer bundles
 * @route   GET /api/products/combos
 * @access  Public
 */
export const getComboOffers = async (req, res) => {
  try {
    const products = await Product.find({ isCombo: true })
      .populate('category', 'name slug')
      .limit(6);

    return res.json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Add review for a product
 * @route   POST /api/products/:id/reviews
 * @access  Private
 */
export const createProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this product' });
    }

    const review = {
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment,
      isVerifiedPurchase: true,
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

    await product.save();

    return res.status(201).json({
      success: true,
      message: 'Review submitted with thanks!',
      data: product.reviews,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
