import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Order } from '../models/Order.js';
import { Setting } from '../models/Setting.js';

dotenv.config();

try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {}

// ONLY 4 CATEGORIES (using local images in /images/icons/)
const exactCategories = [
  {
    name: 'Tea',
    slug: 'tea',
    description: 'Pure, organic, whole-leaf mountain teas rich in natural antioxidants.',
    image: '/images/icons/tea.webp',
    icon: 'Leaf',
    displayOrder: 1,
  },
  {
    name: 'Healthy Snacks',
    slug: 'healthy-snacks',
    description: '100% oil-free, roasted protein-rich sprouted snacks and traditional jaggery laddus.',
    image: '/images/icons/healthy-snacks.webp',
    icon: 'Cookie',
    displayOrder: 2,
  },
  {
    name: 'Healthy Breakfast',
    slug: 'healthy-breakfast',
    description: 'Nutrient-dense morning fuel with whole grain oats and artisanal peanut butter sandwiches.',
    image: '/images/icons/healthy-breakfast.webp',
    icon: 'Coffee',
    displayOrder: 3,
  },
  {
    name: 'Fitness Food',
    slug: 'fitness-food',
    description: 'Clean metabolic boosters: pure artisan black coffee and garden-fresh organic salads.',
    image: '/images/icons/fitness-food.webp',
    icon: 'Sparkles',
    displayOrder: 4,
  },
];

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/tiranga_tea';
    const conn = await mongoose.connect(mongoUri);
    console.log(`Connected to MongoDB: ${conn.connection.host}`);

    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    await Setting.deleteMany();

    console.log('Cleared existing collections...');

    // 1. Create EXACT 4 Categories
    const createdCategories = await Category.insertMany(exactCategories);
    const catMap = {};
    createdCategories.forEach((c) => {
      catMap[c.slug] = c._id;
    });
    console.log(`Inserted ${createdCategories.length} categories.`);

    // 2. Create Users (Admin & Customer)
    const adminUser = await User.create({
      name: 'Tiranga Store Owner',
      username: 'admin',
      email: 'admin@tirangatea.in',
      phone: '8390092632',
      password: 'Admin@12345',
      role: 'admin',
      status: 'Active',
      isPhoneVerified: true,
      isEmailVerified: true,
    });

    const demoCustomer = await User.create({
      name: 'Ananya Sharma',
      email: 'ananya@example.com',
      phone: '9898989898',
      password: 'user123456',
      role: 'customer',
      isPhoneVerified: true,
      isEmailVerified: true,
      addresses: [
        {
          name: 'Ananya Sharma',
          phone: '9898989898',
          street: 'Flat 402, Green Glen View, Hiranandani Estate',
          landmark: 'Opposite Central Park',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400607',
          isDefault: true,
        },
      ],
    });
    console.log('Created Admin and Demo Customer accounts.');

    // 3. Create EXACT 10 PRODUCTS ONLY (using local assets in /images/products/)
    const exact10Products = [
      // 1. Tiranga Green Tea
      {
        name: 'Tiranga Green Tea',
        slug: 'tiranga-green-tea',
        category: catMap['tea'],
        shortDescription: 'Signature whole leaf Himalayan green tea handpicked at 6,500ft with sweet floral notes.',
        description: 'Our crown jewel. Plucked at dawn in the high-altitude Himalayan mist of Kangra Valley. 100% whole leaf buds rich in EGCG polyphenols. Smooth, sweet vegetal aroma with zero bitterness. Promotes cellular detox, boosts metabolic rate, and leaves a lingering sweet herbal aftertaste.',
        image: '/images/products/tiranga-green-tea/main.webp',
        images: [
          '/images/products/tiranga-green-tea/main.webp',
          '/images/products/tiranga-green-tea/gallery-1.webp',
          '/images/products/tiranga-green-tea/gallery-2.webp',
          '/images/products/tiranga-green-tea/gallery-3.webp',
        ],
        gallery: [
          '/images/products/tiranga-green-tea/gallery-1.webp',
          '/images/products/tiranga-green-tea/gallery-2.webp',
          '/images/products/tiranga-green-tea/gallery-3.webp',
        ],
        price: 349,
        discountPrice: 289,
        weightOptions: [
          { weight: '100 ml', price: 349, discountPrice: 289, stock: 80 },
          { weight: '250 ml', price: 799, discountPrice: 649, stock: 50 },
          { weight: '500 ml', price: 1499, discountPrice: 1199, stock: 30 },
        ],
        defaultWeight: '100 ml',
        stock: 160,
        sku: 'TRG-GT-01',
        rating: 4.95,
        numReviews: 245,
        isFeatured: true,
        isBestSeller: true,
        isCombo: false,
        tags: ['green tea', 'organic', 'detox', 'antioxidants', 'signature'],
        benefits: [
          'Supercharged with natural EGCG catechins',
          'Supports healthy weight management & metabolism',
          'Provides calm, focused alert energy without jitters',
          'Promotes radiant skin & cellular rejuvenation',
        ],
        ingredients: ['100% Whole Leaf Organic Himalayan Green Tea (Camellia sinensis)'],
        brewingGuide: {
          temperature: '80°C - 85°C',
          brewTime: '2 - 3 Minutes',
          servings: '1 tsp (2.5g) per 200ml cup',
          instructions: 'Pour warm water over leaves. Never use boiling water. Infuse for 2-3 minutes, strain and enjoy.',
        },
        nutrition: {
          calories: '2 kcal',
          caffeine: 'Low (15-20mg)',
          antioxidants: '320mg polyphenols per cup',
        },
      },

      // 2. Green Tea
      {
        name: 'Green Tea',
        slug: 'green-tea',
        category: catMap['tea'],
        shortDescription: 'Pure classic whole leaf green tea with clean grassy notes and crisp freshness.',
        description: 'Pure, authentic single-origin green tea leaves gently steam-treated to preserve natural chlorophyl and vital micronutrients. Ideal for everyday morning and post-meal cleansing routines.',
        image: '/images/products/green-tea/main.webp',
        images: [
          '/images/products/green-tea/main.webp',
          '/images/products/green-tea/gallery-1.webp',
          '/images/products/green-tea/gallery-2.webp',
          '/images/products/green-tea/gallery-3.webp',
        ],
        gallery: [
          '/images/products/green-tea/gallery-1.webp',
          '/images/products/green-tea/gallery-2.webp',
          '/images/products/green-tea/gallery-3.webp',
        ],
        price: 299,
        discountPrice: 249,
        weightOptions: [
          { weight: '100 ml', price: 299, discountPrice: 249, stock: 90 },
          { weight: '250 ml', price: 699, discountPrice: 569, stock: 60 },
        ],
        defaultWeight: '100 ml',
        stock: 150,
        sku: 'TRG-GT-02',
        rating: 4.8,
        numReviews: 180,
        isFeatured: false,
        isBestSeller: true,
        isCombo: false,
        tags: ['green tea', 'classic', 'organic', 'detox', 'wellness'],
        benefits: [
          'High bioavailable tea flavonoids',
          'Supports natural digestion and gut balance',
          'Refreshing mid-day mental clarity booster',
        ],
        ingredients: ['100% Pure Organic Green Tea Leaves'],
        brewingGuide: {
          temperature: '85°C',
          brewTime: '2 - 3 Minutes',
          servings: '1 rounded tsp per cup',
          instructions: 'Steep gently in warm water. Can be re-steeped up to twice.',
        },
        nutrition: {
          calories: '0 kcal',
          caffeine: 'Low (18mg)',
          antioxidants: 'High Bioactive Catechins',
        },
      },

      // 3. Honey Green Tea (Pure Honey & Green Tea, NO watermelon)
      {
        name: 'Honey Green Tea',
        slug: 'honey-green-tea',
        category: catMap['tea'],
        shortDescription: 'Hand-rolled green tea pearls infused with pure raw multi-floral forest honey.',
        description: 'A harmonious symphony of wild raw honey nectar and silky tender green leaves. Natural honey crystals gently melt into the green liquor, providing soothing warmth without refined sugar.',
        image: '/images/products/honey-green-tea/main.webp',
        images: [
          '/images/products/honey-green-tea/main.webp',
          '/images/products/honey-green-tea/gallery-1.webp',
          '/images/products/honey-green-tea/gallery-2.webp',
          '/images/products/honey-green-tea/gallery-3.webp',
        ],
        gallery: [
          '/images/products/honey-green-tea/gallery-1.webp',
          '/images/products/honey-green-tea/gallery-2.webp',
          '/images/products/honey-green-tea/gallery-3.webp',
        ],
        price: 379,
        discountPrice: 319,
        weightOptions: [
          { weight: '100 ml', price: 379, discountPrice: 319, stock: 70 },
          { weight: '250 ml', price: 850, discountPrice: 710, stock: 45 },
        ],
        defaultWeight: '100 ml',
        stock: 115,
        sku: 'TRG-HGT-03',
        rating: 4.92,
        numReviews: 210,
        isFeatured: true,
        isBestSeller: true,
        isCombo: false,
        tags: ['honey green tea', 'immunity', 'soothing', 'raw honey'],
        benefits: [
          'Natural throat soother and immunity booster',
          'Combines anti-inflammatory honey enzymes with tea EGCG',
          'Calming evening ritual drink',
        ],
        ingredients: ['Organic Green Tea Leaves', 'Natural Multifloral Raw Honey Crystals', 'Marigold Petals'],
        brewingGuide: {
          temperature: '85°C',
          brewTime: '3 Minutes',
          servings: '1 tsp per 200ml',
          instructions: 'Steep for 3 minutes. The aroma of wild honey blossoms will fill your cup.',
        },
        nutrition: {
          calories: '8 kcal',
          caffeine: 'Low (15mg)',
          antioxidants: 'Synergistic Honey Polyphenols',
        },
      },

      // 4. Lemon Green Tea
      {
        name: 'Lemon Green Tea',
        slug: 'lemon-green-tea',
        category: catMap['tea'],
        shortDescription: 'Fresh sun-dried citrus lemon rind blended with antioxidant green tea leaves.',
        description: 'The golden combination of solar-dehydrated organic lemon peel and tender green tea. Refreshing, vibrant, and packed with bioflavonoids that cut through midday lethargy.',
        image: '/images/products/lemon-green-tea/main.webp',
        images: [
          '/images/products/lemon-green-tea/main.webp',
          '/images/products/lemon-green-tea/gallery-1.webp',
          '/images/products/lemon-green-tea/gallery-2.webp',
          '/images/products/lemon-green-tea/gallery-3.webp',
        ],
        gallery: [
          '/images/products/lemon-green-tea/gallery-1.webp',
          '/images/products/lemon-green-tea/gallery-2.webp',
          '/images/products/lemon-green-tea/gallery-3.webp',
        ],
        price: 349,
        discountPrice: 299,
        weightOptions: [
          { weight: '100 ml', price: 349, discountPrice: 299, stock: 85 },
          { weight: '250 ml', price: 799, discountPrice: 679, stock: 50 },
        ],
        defaultWeight: '100 ml',
        stock: 135,
        sku: 'TRG-LGT-04',
        rating: 4.88,
        numReviews: 195,
        isFeatured: true,
        isBestSeller: true,
        isCombo: false,
        tags: ['lemon green tea', 'citrus', 'vitamin c', 'refreshing', 'fat burner'],
        benefits: [
          'Rich in natural Vitamin C and limonoids',
          'Aids digestive motility and liver cleanse',
          'Delicious served hot or iced with crushed mint',
        ],
        ingredients: ['Kangra Green Tea', 'Sun-Dried Lemon Rind', 'Lemongrass', 'Ginger Shreds'],
        brewingGuide: {
          temperature: '85°C',
          brewTime: '2 - 3 Minutes',
          servings: '1 tsp per cup',
          instructions: 'Steep for 3 minutes. Garnish with a fresh mint leaf for an energizing sip.',
        },
        nutrition: {
          calories: '3 kcal',
          caffeine: 'Low (16mg)',
          antioxidants: 'Elevated Ascorbic Acid + Theaflavins',
        },
      },

      // 5. Black Coffee
      {
        name: 'Black Coffee',
        slug: 'black-coffee',
        category: catMap['fitness-food'],
        shortDescription: '100% Single-Estate Arabica dark roast whole bean & ground coffee for intense focus.',
        description: 'Slow-roasted high-elevation Arabica beans from Chikmagalur hills. Delivers deep dark chocolate and smoky hazelnut undertones with zero sugar, zero milk, and zero additives. The ultimate clean pre-workout metabolism igniter.',
        image: '/images/products/black-coffee/main.webp',
        images: [
          '/images/products/black-coffee/main.webp',
          '/images/products/black-coffee/gallery-1.webp',
          '/images/products/black-coffee/gallery-2.webp',
          '/images/products/black-coffee/gallery-3.webp',
        ],
        gallery: [
          '/images/products/black-coffee/gallery-1.webp',
          '/images/products/black-coffee/gallery-2.webp',
          '/images/products/black-coffee/gallery-3.webp',
        ],
        price: 329,
        discountPrice: 269,
        weightOptions: [
          { weight: '100g', price: 329, discountPrice: 269, stock: 75 },
          { weight: '250g', price: 749, discountPrice: 599, stock: 40 },
        ],
        defaultWeight: '100g',
        stock: 115,
        sku: 'TRG-BC-05',
        rating: 4.9,
        numReviews: 165,
        isFeatured: true,
        isBestSeller: true,
        isCombo: false,
        tags: ['black coffee', 'pre workout', 'arabica', 'metabolism', 'fitness food'],
        benefits: [
          'Zero calories, clean metabolic pre-workout booster',
          'Sharpens mental focus and dopamine alertness',
          'Rich in chlorogenic acid antioxidants',
        ],
        ingredients: ['100% Single-Origin Estate Roasted Arabica Coffee Beans'],
        brewingGuide: {
          temperature: '92°C - 96°C',
          brewTime: '3 - 4 Minutes',
          servings: '1 tablespoon ground coffee per 200ml cup',
          instructions: 'Brew with French Press, pour-over dripper, or traditional filter.',
        },
        nutrition: {
          calories: '1 kcal',
          caffeine: 'High (80-95mg)',
          antioxidants: 'Chlorogenic Polyphenols',
        },
      },

      // 6. Sprouts Bhel (100% Realistic Sprouted Moong Bowl, NO samosa, NO fried snacks)
      {
        name: 'Sprouts Bhel',
        slug: 'sprouts-bhel',
        category: catMap['healthy-snacks'],
        shortDescription: '100% Oil-free vacuum-roasted sprouted moong, matki, onion, tomato, lemon & tangy spices.',
        description: 'The guilt-free snacking masterpiece! Naturally sprouted organic green moong and matki tossed with finely chopped onions, juicy tomatoes, fresh coriander, spicy green chillies, zesty lemon juice, and roasted chaat masala. 14g plant protein per pack with 0% oil and zero fried ingredients.',
        image: '/images/products/sprouts-bhel/main.webp',
        images: [
          '/images/products/sprouts-bhel/main.webp',
          '/images/products/sprouts-bhel/gallery-1.webp',
          '/images/products/sprouts-bhel/gallery-2.webp',
          '/images/products/sprouts-bhel/gallery-3.webp',
        ],
        gallery: [
          '/images/products/sprouts-bhel/gallery-1.webp',
          '/images/products/sprouts-bhel/gallery-2.webp',
          '/images/products/sprouts-bhel/gallery-3.webp',
        ],
        price: 199,
        discountPrice: 169,
        weightOptions: [
          { weight: '150g', price: 199, discountPrice: 169, stock: 120 },
          { weight: '300g (Pack of 2)', price: 380, discountPrice: 310, stock: 80 },
        ],
        defaultWeight: '150g',
        stock: 200,
        sku: 'TRG-SB-06',
        rating: 4.95,
        numReviews: 320,
        isFeatured: true,
        isBestSeller: true,
        isCombo: false,
        tags: ['sprouts bhel', 'oil free', 'high protein', 'healthy snacks', 'roasted', 'sprouted moong'],
        benefits: [
          '14g Natural Plant Protein per pack',
          '100% Oil-Free, Zero cholesterol, Zero trans fats',
          'High dietary fiber promotes fullness & gut health',
        ],
        ingredients: ['Sprouted Green Moong', 'Sprouted Matki', 'Chopped Onions', 'Diced Tomatoes', 'Coriander', 'Lemon Juice', 'Himalayan Pink Salt', 'Chaat Masala'],
        brewingGuide: {
          temperature: 'Ready to Eat',
          brewTime: 'Instant',
          servings: 'Snack straight from pack or bowl',
          instructions: 'Enjoy straight from the tin or toss with chopped cucumber, extra lemon, and fresh coriander for an authentic street chaat sensation.',
        },
        nutrition: {
          calories: '142 kcal per 40g serving',
          caffeine: '0mg',
          antioxidants: 'Zinc & Plant Micronutrients',
        },
      },

      // 7. Peanuts with Jaggery Laddu (Homemade golden-brown peanut + jaggery balls)
      {
        name: 'Peanuts with Jaggery Laddu',
        slug: 'peanuts-with-jaggery-laddu',
        category: catMap['healthy-snacks'],
        shortDescription: 'Traditional handcrafted roasted peanut & unrefined organic jaggery energy balls.',
        description: 'Made the authentic village grandmother way. Crushed hand-roasted desi peanuts bound with iron-rich organic golden jaggery (Gul) and a touch of fragrant green cardamom. Visible peanut pieces, rich caramel crunch, no white sugar, no glucose syrup, no preservatives.',
        image: '/images/products/peanuts-jaggery-laddu/main.webp',
        images: [
          '/images/products/peanuts-jaggery-laddu/main.webp',
          '/images/products/peanuts-jaggery-laddu/gallery-1.webp',
          '/images/products/peanuts-jaggery-laddu/gallery-2.webp',
          '/images/products/peanuts-jaggery-laddu/gallery-3.webp',
        ],
        gallery: [
          '/images/products/peanuts-jaggery-laddu/gallery-1.webp',
          '/images/products/peanuts-jaggery-laddu/gallery-2.webp',
          '/images/products/peanuts-jaggery-laddu/gallery-3.webp',
        ],
        price: 249,
        discountPrice: 209,
        weightOptions: [
          { weight: '200g (8 Laddus)', price: 249, discountPrice: 209, stock: 90 },
          { weight: '400g (16 Laddus)', price: 470, discountPrice: 389, stock: 55 },
        ],
        defaultWeight: '200g (8 Laddus)',
        stock: 145,
        sku: 'TRG-PJL-07',
        rating: 4.92,
        numReviews: 240,
        isFeatured: false,
        isBestSeller: true,
        isCombo: false,
        tags: ['laddu', 'jaggery', 'peanuts', 'energy snack', 'iron rich', 'healthy snacks'],
        benefits: [
          'Rich in natural iron, calcium, and magnesium from desi jaggery',
          'Wholesome monounsaturated healthy fats & plant protein',
          'Instant sustained stamina boost for active days',
        ],
        ingredients: ['Slow-Roasted Desi Peanuts', 'Organic Sugarcane Jaggery (Gud)', 'Cardamom Powder'],
        brewingGuide: {
          temperature: 'Ready to Eat',
          brewTime: 'Instant',
          servings: '1-2 laddus daily with green tea',
          instructions: 'Pair with your afternoon cup of Tiranga Green Tea for a guilt-free sweet accompaniment.',
        },
        nutrition: {
          calories: '115 kcal per laddu',
          caffeine: '0mg',
          antioxidants: 'Bioavailable Iron & Folate',
        },
      },

      // 8. Brown Bread Peanut Butter Banana Sandwich (100% Brown Bread & Fresh Banana Slices, NO white bread)
      {
        name: 'Brown Bread Peanut Butter Banana Sandwich',
        slug: 'brown-bread-peanut-butter-banana-sandwich',
        category: catMap['healthy-breakfast'],
        shortDescription: '100% Whole wheat brown bread layered with slow-stoneground roasted peanut butter and fresh banana slices.',
        description: 'Freshly prepared daily with 100% whole wheat sourdough brown bread, in-house stoneground roasted peanut butter, and fresh ripe banana slices. Topped with chia seeds and a touch of raw forest honey. Delivers 16g plant protein, potassium, and complex slow-burning carbohydrates with zero white bread.',
        image: '/images/products/peanut-butter-banana-sandwich/main.webp',
        images: [
          '/images/products/peanut-butter-banana-sandwich/main.webp',
          '/images/products/peanut-butter-banana-sandwich/gallery-1.webp',
          '/images/products/peanut-butter-banana-sandwich/gallery-2.webp',
          '/images/products/peanut-butter-banana-sandwich/gallery-3.webp',
        ],
        gallery: [
          '/images/products/peanut-butter-banana-sandwich/gallery-1.webp',
          '/images/products/peanut-butter-banana-sandwich/gallery-2.webp',
          '/images/products/peanut-butter-banana-sandwich/gallery-3.webp',
        ],
        price: 179,
        discountPrice: 149,
        weightOptions: [
          { weight: 'Standard (2 Slices)', price: 179, discountPrice: 149, stock: 60 },
          { weight: 'Double Power (4 Slices)', price: 299, discountPrice: 249, stock: 40 },
        ],
        defaultWeight: 'Standard (2 Slices)',
        stock: 100,
        sku: 'TRG-PBS-08',
        rating: 4.87,
        numReviews: 140,
        isFeatured: false,
        isBestSeller: true,
        isCombo: false,
        tags: ['peanut butter banana sandwich', 'sandwich', 'brown bread', 'banana', 'breakfast', 'protein'],
        benefits: [
          '16g Complete Plant Protein & Potassium per serving',
          'Complex carbohydrates provide steady 4-hour morning energy',
          'Zero palm oil, zero hydrogenated vegetable fats',
        ],
        ingredients: ['100% Whole Wheat Brown Bread', 'Pure Roasted Peanut Butter', 'Fresh Ripe Banana Slices', 'Chia Seeds', 'Forest Honey'],
        brewingGuide: {
          temperature: 'Freshly Assembled',
          brewTime: 'Ready to Eat',
          servings: '1 pack',
          instructions: 'Enjoy warm or toasted with a cup of Tiranga Green Tea or Black Coffee.',
        },
        nutrition: {
          calories: '310 kcal per serving',
          caffeine: '0mg',
          antioxidants: 'Vitamin E & Magnesium',
        },
      },

      // 9. Healthy Oats
      {
        name: 'Healthy Oats',
        slug: 'healthy-oats',
        category: catMap['healthy-breakfast'],
        shortDescription: 'Steamed rolled whole oats with chia, pumpkin seeds, fresh bananas, blueberries and almond flakes.',
        description: 'Premium whole-grain rolled oats harvested from cool foothills and served with fresh banana slices, blueberries, chia seeds, and crunchy almonds. Packed with beta-glucan soluble fiber that supports heart health, stabilizes metabolism, and keeps you delightfully energized all morning without any added refined sugars or processed fillers.',
        image: '/images/products/healthy-oats/main.webp',
        images: [
          '/images/products/healthy-oats/main.webp',
          '/images/products/healthy-oats/gallery-1.webp',
          '/images/products/healthy-oats/gallery-2.webp',
          '/images/products/healthy-oats/gallery-3.webp',
        ],
        gallery: [
          '/images/products/healthy-oats/gallery-1.webp',
          '/images/products/healthy-oats/gallery-2.webp',
          '/images/products/healthy-oats/gallery-3.webp',
        ],
        price: 289,
        discountPrice: 239,
        weightOptions: [
          { weight: '400g Pouch', price: 289, discountPrice: 239, stock: 80 },
          { weight: '800g Value Pack', price: 549, discountPrice: 449, stock: 50 },
        ],
        defaultWeight: '400g Pouch',
        stock: 130,
        sku: 'TRG-HO-09',
        rating: 4.89,
        numReviews: 175,
        isFeatured: false,
        isBestSeller: true,
        isCombo: false,
        tags: ['oats', 'healthy breakfast', 'beta glucan', 'fiber', 'superfood', 'berries', 'banana', 'chia'],
        benefits: [
          'High Beta-Glucan soluble fiber supports healthy heart & cholesterol',
          'Low glycemic index prevents mid-morning energy crashes',
          'Enriched with antioxidant pumpkin seeds, chia, and almond flakes',
          'Topped with fresh potassium-rich banana and antioxidant blueberries',
        ],
        ingredients: [
          '100% Whole Rolled Oats',
          'Chia Seeds',
          'Pumpkin Seeds',
          'Sliced Almonds & Walnuts',
          'Dried Cranberries & Blueberries',
          'Serving Suggestion: Fresh Banana Slices with Warm Milk or Honey Drizzle',
        ],
        brewingGuide: {
          temperature: 'Simmer 3-5 mins',
          brewTime: '5 Minutes',
          servings: '40g with 200ml hot milk or warm water',
          instructions: 'Simmer rolled oats with milk or water for 3-5 minutes until rich and creamy. Garnish with fresh banana slices, berries, chia seeds, and a drizzle of raw honey.',
        },
        nutrition: {
          calories: '158 kcal per 40g serving',
          caffeine: '0mg',
          antioxidants: 'Beta-Glucan, Flavonoids & Vitamin B Complex',
        },
      },

      // 10. Fresh Healthy Salad
      {
        name: 'Fresh Healthy Salad',
        slug: 'fresh-healthy-salad',
        category: catMap['fitness-food'],
        shortDescription: 'Hydroponic crisp garden greens, cherry tomatoes, cucumbers, avocado, seeds & lemon-herb vinaigrette.',
        description: 'Harvested daily from certified organic farms. A vibrant medley of fresh romaine, baby spinach, crisp cucumbers, cherry tomatoes, hass avocado, sprouted seeds, and cold-pressed extra virgin olive oil vinaigrette. Pure macro nutrition.',
        image: '/images/products/fresh-salad/main.webp',
        images: [
          '/images/products/fresh-salad/main.webp',
          '/images/products/fresh-salad/gallery-1.webp',
          '/images/products/fresh-salad/gallery-2.webp',
          '/images/products/fresh-salad/gallery-3.webp',
        ],
        gallery: [
          '/images/products/fresh-salad/gallery-1.webp',
          '/images/products/fresh-salad/gallery-2.webp',
          '/images/products/fresh-salad/gallery-3.webp',
        ],
        price: 229,
        discountPrice: 189,
        weightOptions: [
          { weight: 'Standard Bowl (300g)', price: 229, discountPrice: 189, stock: 70 },
          { weight: 'Grand Fitness Bowl (500g)', price: 349, discountPrice: 289, stock: 45 },
        ],
        defaultWeight: 'Standard Bowl (300g)',
        stock: 115,
        sku: 'TRG-FHS-10',
        rating: 4.93,
        numReviews: 230,
        isFeatured: true,
        isBestSeller: true,
        isCombo: false,
        tags: ['fresh salad', 'greens', 'organic', 'vegan', 'fitness food'],
        benefits: [
          'Loaded with live digestive enzymes, vitamins A, C & K',
          'Alkalizing, hydrating, and low-calorie fiber bomb',
          'Prepared fresh upon order with zero chemical washes',
        ],
        ingredients: ['Organic Romaine & Baby Spinach', 'Cherry Tomatoes', 'English Cucumbers', 'Avocado', 'Flax Seeds', 'Cold-Pressed Olive Dressing'],
        brewingGuide: {
          temperature: 'Chilled / Fresh',
          brewTime: 'Ready to Eat',
          servings: '1 bowl',
          instructions: 'Drizzle the included fresh lemon-herb vinaigrette, shake gently, and enjoy pure vitality.',
        },
        nutrition: {
          calories: '110 kcal per bowl',
          caffeine: '0mg',
          antioxidants: 'Carotenoids, Lutein & Polyphenols',
        },
      },
    ];

    const createdProducts = await Product.insertMany(exact10Products);
    console.log(`Inserted EXACT ${createdProducts.length} products with local WebP asset paths.`);

    // 4. Create Initial Store Settings with local banners
    await Setting.create({
      storeName: 'Tiranga Tea & Healthy Snacks',
      tagline: 'Pure Mountain Leaves & Wholesome Farm Goodness',
      supportPhone: '+91 8390092632, +91 8788061690',
      supportEmail: 'care@tirangatea.com',
      whatsappNumber: '+918390092632',
      storeAddress: 'Near Rankala, Kolhapur, Maharashtra, India',
      deliveryFee: 49,
      freeDeliveryThreshold: 499,
      taxRatePercentage: 5,
      bannerNotice: '✨ Free Express Delivery on orders above ₹499 | Handcrafted in Kolhapur ✨',
      banners: [
        {
          title: 'Tiranga Green Tea & Fresh Healthy Salad',
          subtitle: 'Handpicked first-grade whole leaves, sun-dried citrus, and oil-free roasted sprouted snacks.',
          badge: '100% Organic & Farm Sourced',
          image: '/images/banners/lifestyle-story.webp',
          buttonText: 'Explore Collection',
          buttonLink: '/shop',
          active: true,
        },
      ],
      isSmsEnabled: true,
      isWhatsAppEnabled: true,
      razorpayEnabled: true,
      codEnabled: true,
      upiEnabled: true,
    });
    console.log('Created default store settings.');

    // 6. Create Demo Orders for live tracking demonstration (using ONLY local product images)
    const order1 = await Order.create({
      orderId: 'TRG-84920',
      user: demoCustomer._id,
      orderItems: [
        {
          product: createdProducts[0]._id, // Tiranga Green Tea
          name: createdProducts[0].name,
          slug: createdProducts[0].slug,
          image: createdProducts[0].images[0],
          weight: '100 ml',
          price: 289,
          quantity: 2,
        },
        {
          product: createdProducts[5]._id, // Sprouts Bhel
          name: createdProducts[5].name,
          slug: createdProducts[5].slug,
          image: createdProducts[5].images[0],
          weight: '150g',
          price: 169,
          quantity: 1,
        },
      ],
      shippingAddress: {
        fullName: demoCustomer.addresses[0].name,
        phone: demoCustomer.addresses[0].phone,
        street: demoCustomer.addresses[0].street,
        landmark: demoCustomer.addresses[0].landmark,
        city: demoCustomer.addresses[0].city,
        state: demoCustomer.addresses[0].state,
        pincode: demoCustomer.addresses[0].pincode,
      },
      paymentMethod: 'UPI',
      paymentResult: {
        id: 'UPI-DEMO-9988',
        status: 'VERIFIED',
        upi_txn_id: 'GPay-492049284102',
        update_time: new Date().toISOString(),
      },
      itemsPrice: 747,
      shippingPrice: 0,
      discountAmount: 0,
      totalPrice: 747,
      orderStatus: 'Shipped',
      isPaid: true,
      paidAt: new Date(Date.now() - 36 * 60 * 60 * 1000),
      trackingNumber: 'EHL-MUM-994821',
      courierName: 'BlueDart Express Green',
      estimatedDelivery: 'Tomorrow, by 6:00 PM',
      statusTimeline: [
        { status: 'Confirmed', comment: 'Order verified & payment received', timestamp: new Date(Date.now() - 40 * 60 * 60 * 1000) },
        { status: 'Packed', comment: 'Carefully sealed in moisture-barrier gold foil tins', timestamp: new Date(Date.now() - 28 * 60 * 60 * 1000) },
        { status: 'Shipped', comment: 'Handed over to BlueDart courier hub in Mumbai Central', timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000) },
      ],
    });

    const order2 = await Order.create({
      orderId: 'TRG-77319',
      user: demoCustomer._id,
      orderItems: [
        {
          product: createdProducts[9]._id, // Fresh Healthy Salad
          name: createdProducts[9].name,
          slug: createdProducts[9].slug,
          image: createdProducts[9].images[0],
          weight: 'Standard Bowl (300g)',
          price: 189,
          quantity: 2,
        },
        {
          product: createdProducts[4]._id, // Black Coffee
          name: createdProducts[4].name,
          slug: createdProducts[4].slug,
          image: createdProducts[4].images[0],
          weight: '100g',
          price: 269,
          quantity: 1,
        },
      ],
      shippingAddress: {
        fullName: demoCustomer.addresses[0].name,
        phone: demoCustomer.addresses[0].phone,
        street: demoCustomer.addresses[0].street,
        landmark: demoCustomer.addresses[0].landmark,
        city: demoCustomer.addresses[0].city,
        state: demoCustomer.addresses[0].state,
        pincode: demoCustomer.addresses[0].pincode,
      },
      paymentMethod: 'Razorpay',
      paymentResult: {
        id: 'pay_rzp_demo_4411',
        status: 'COMPLETED',
        razorpay_order_id: 'order_rzp_4411',
        razorpay_payment_id: 'pay_rzp_demo_4411',
      },
      itemsPrice: 647,
      shippingPrice: 0,
      discountAmount: 0,
      totalPrice: 647,
      orderStatus: 'Delivered',
      isPaid: true,
      paidAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      isDelivered: true,
      deliveredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      trackingNumber: 'EHL-DEL-77319',
      courierName: 'Delhivery Air',
      statusTimeline: [
        { status: 'Confirmed', comment: 'Order placed via Razorpay', timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
        { status: 'Packed', comment: 'Items packaged in chilled moisture-barrier box', timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) },
        { status: 'Shipped', comment: 'Dispatched via Delhivery Air', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
        { status: 'Out for Delivery', comment: 'Driver out for delivery in Hiranandani Estate', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
        { status: 'Delivered', comment: 'Package delivered safely to recipient', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      ],
    });

    console.log(`Created sample test orders (${order1.orderId}, ${order2.orderId}) for live tracking.`);
    console.log('\n======================================================');
    console.log('✅ Database Seeded with EXACT 10 PRODUCTS & LOCAL WEBP ASSETS!');
    console.log('======================================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
