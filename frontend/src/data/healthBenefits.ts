export interface BenefitItem {
  title: string;
  description: string;
  icon: string; // Lucide icon name
  tag?: string;
}

export interface ProductHealthBenefits {
  slug: string;
  name: string;
  headline: string;
  tagline: string;
  benefits: BenefitItem[];
}

export const HEALTH_BENEFITS_MAP: Record<string, ProductHealthBenefits> = {
  // 1. Green Tea
  'green-tea': {
    slug: 'green-tea',
    name: 'Green Tea',
    headline: 'Pure Whole Leaf Mountain Vitality',
    tagline: 'High altitude Himalayan leaves steamed immediately to lock in raw EGCG catechins.',
    benefits: [
      {
        title: 'Rich in Antioxidants',
        description: 'Packed with high-potency EGCG polyphenols that combat free radicals and protect cells.',
        icon: 'ShieldCheck',
        tag: 'Cellular Defense',
      },
      {
        title: 'Supports Metabolism',
        description: 'Naturally stimulates calorie burn and thermogenesis for clean, sustained weight control.',
        icon: 'Flame',
        tag: 'Fat Oxidation',
      },
      {
        title: 'Refreshes the Body',
        description: 'Deeply hydrates and restores mental alertness with balanced L-theanine and low caffeine.',
        icon: 'Sparkles',
        tag: 'Calm Focus',
      },
      {
        title: 'Boosts Immunity',
        description: 'Fortifies your body’s daily immune defense system against seasonal changes and fatigue.',
        icon: 'HeartHandshake',
        tag: 'Daily Defense',
      },
    ],
  },

  // 2. Gulachi Green Tea
  'gulachi-green-tea': {
    slug: 'gulachi-green-tea',
    name: 'Gulachi Green Tea',
    headline: 'Traditional Kolhapur Organic Jaggery Fusion',
    tagline: 'Handcrafted with unrefined mineral-rich jaggery and tender whole green tea leaves.',
    benefits: [
      {
        title: 'Natural Jaggery Goodness',
        description: 'Sweetened only with organic Kolhapur jaggery, traditional ayurvedic digestive nectar.',
        icon: 'Sparkles',
        tag: '100% Organic Jaggery',
      },
      {
        title: 'No Refined Sugar',
        description: 'Completely free from white processed sugars, chemical bleaching agents, or synthetics.',
        icon: 'ShieldOff',
        tag: 'Zero Chemical Sugar',
      },
      {
        title: 'Rich in Minerals',
        description: 'Naturally supplies iron, magnesium, and potassium to nourish vitality and stamina.',
        icon: 'Zap',
        tag: 'Vital Iron & Minerals',
      },
      {
        title: 'Healthy Energy',
        description: 'Smooth, sustained glucose release that avoids steep sugar spikes and sudden crashes.',
        icon: 'BatteryCharging',
        tag: 'Sustained Stamina',
      },
    ],
  },
  'tiranga-green-tea': {
    slug: 'tiranga-green-tea',
    name: 'Tiranga Green Tea',
    headline: 'Signature Organic Jaggery Mountain Tea',
    tagline: 'Our flagship Kolhapur blend combining pure leaves with organic jaggery.',
    benefits: [
      {
        title: 'Natural Jaggery Goodness',
        description: 'Sweetened only with organic Kolhapur jaggery, traditional ayurvedic digestive nectar.',
        icon: 'Sparkles',
        tag: '100% Organic Jaggery',
      },
      {
        title: 'No Refined Sugar',
        description: 'Completely free from white processed sugars, chemical bleaching agents, or synthetics.',
        icon: 'ShieldOff',
        tag: 'Zero Chemical Sugar',
      },
      {
        title: 'Rich in Minerals',
        description: 'Naturally supplies iron, magnesium, and potassium to nourish vitality and stamina.',
        icon: 'Zap',
        tag: 'Vital Iron & Minerals',
      },
      {
        title: 'Healthy Energy',
        description: 'Smooth, sustained glucose release that avoids steep sugar spikes and sudden crashes.',
        icon: 'BatteryCharging',
        tag: 'Sustained Stamina',
      },
    ],
  },

  // 3. Honey Green Tea
  'honey-green-tea': {
    slug: 'honey-green-tea',
    name: 'Honey Green Tea',
    headline: 'Wild Forest Raw Honey & Mountain Leaf Elixir',
    tagline: 'Sustainably sourced raw nectar carefully blended with pristine green tea buds.',
    benefits: [
      {
        title: 'Supports Immunity',
        description: 'Synergistic combination of floral bio-enzymes and tea flavonoids to fight pathogens.',
        icon: 'ShieldCheck',
        tag: 'Bioactive Support',
      },
      {
        title: 'Natural Sweetness',
        description: 'Delicate soothing sweetness with zero artificial syrups or processed additives.',
        icon: 'Smile',
        tag: 'Wild Blossom Honey',
      },
      {
        title: 'Soothes the Throat',
        description: 'Provides instant comforting relief for dry or itchy throats and respiratory pathways.',
        icon: 'Wind',
        tag: 'Throat Soother',
      },
      {
        title: 'Antioxidant-Rich',
        description: 'Double antioxidant shielding from active polyphenols and raw raw honey enzymes.',
        icon: 'Activity',
        tag: 'Cell Protection',
      },
    ],
  },

  // 4. Lemon Green Tea
  'lemon-green-tea': {
    slug: 'lemon-green-tea',
    name: 'Lemon Green Tea',
    headline: 'Sun-Drenched Citrus Refreshment',
    tagline: 'Zesty organic lemon peel and vitamin-rich citrus extracts with mountain tea leaves.',
    benefits: [
      {
        title: 'Rich in Vitamin C',
        description: 'High active ascorbic acid content supporting collagen synthesis and skin glow.',
        icon: 'Sun',
        tag: 'Immune Vitamin C',
      },
      {
        title: 'Refreshing Taste',
        description: 'Crisp, invigorating citrus aroma that awakens your senses at any hour of the day.',
        icon: 'Sparkles',
        tag: 'Zesty Awakening',
      },
      {
        title: 'Supports Digestion',
        description: 'Assists natural gastric motility and alleviates post-meal heaviness and bloating.',
        icon: 'Leaf',
        tag: 'Gut Ease',
      },
      {
        title: 'Detoxifying',
        description: 'Gentle systemic flush that cleanses metabolic waste and alkalizes the digestive tract.',
        icon: 'Droplets',
        tag: 'Daily Detox Flush',
      },
    ],
  },

  // 5. Black Coffee
  'black-coffee': {
    slug: 'black-coffee',
    name: 'Black Coffee',
    headline: 'Artisan Dark Roast Mountain Beans',
    tagline: 'Single-origin South Indian shade-grown beans roasted for intense aroma and zero calories.',
    benefits: [
      {
        title: 'Boosts Focus',
        description: 'Sharpens cognitive clarity, vigilance, and neural focus without jittery spikes.',
        icon: 'Brain',
        tag: 'Sharp Cognition',
      },
      {
        title: 'Improves Energy',
        description: 'Maximizes workout stamina, metabolic heartiness, and athletic endurance output.',
        icon: 'Zap',
        tag: 'Peak Performance',
      },
      {
        title: 'Low Calories',
        description: 'Near-zero caloric load making it an ideal pre-workout and fasting beverage companion.',
        icon: 'Scale',
        tag: 'Clean Fasting Safe',
      },
      {
        title: 'Rich in Antioxidants',
        description: 'Abundant in chlorogenic acids and polyphenols that promote longevity and vascular health.',
        icon: 'Heart',
        tag: 'Heart Longevity',
      },
    ],
  },

  // 6. Sprouts Bhel
  'sprouts-bhel': {
    slug: 'sprouts-bhel',
    name: 'Sprouts Bhel',
    headline: 'Crunchy Protein Sprouted Chaat',
    tagline: 'Germinated organic moong and moth pulses tossed with Kolhapur tangy spices and zero oil.',
    benefits: [
      {
        title: 'High Protein',
        description: 'Bio-available plant protein from freshly germinated pulses to nourish lean muscle recovery.',
        icon: 'Dumbbell',
        tag: 'Plant Protein Power',
      },
      {
        title: 'High Fiber',
        description: 'Prebiotic dietary fiber that stabilizes blood sugar and fuels gut microbiome diversity.',
        icon: 'Activity',
        tag: 'Gut Health Fiber',
      },
      {
        title: 'Rich in Vitamins',
        description: 'Sprouting multiplies active B-complex, folate, and Vitamin K concentrations naturally.',
        icon: 'Sparkles',
        tag: 'Live Bio-Vitamins',
      },
      {
        title: 'Healthy Evening Snack',
        description: '100% oil-free, roasted, and crunchy. The guilt-free answer to evening chaat cravings.',
        icon: 'CheckCircle2',
        tag: '100% Oil-Free Crunch',
      },
    ],
  },

  // 7. Peanuts with Jaggery Laddu
  'peanuts-with-jaggery-laddu': {
    slug: 'peanuts-with-jaggery-laddu',
    name: 'Peanuts with Jaggery Laddu',
    headline: 'Traditional High-Energy Farm Laddus',
    tagline: 'Slow-roasted desi groundnuts bound with iron-dense Kolhapur black jaggery.',
    benefits: [
      {
        title: 'Natural Energy',
        description: 'Wholesome source of steady calories, healthy unsaturated fats, and plant micronutrients.',
        icon: 'Zap',
        tag: 'Instant Revitalizer',
      },
      {
        title: 'Protein Rich',
        description: 'Essential amino acids and dense protein support muscle strength and repair.',
        icon: 'Dumbbell',
        tag: 'Dense Plant Protein',
      },
      {
        title: 'Iron Rich',
        description: 'Traditional jaggery helps increase hemoglobin synthesis and fights daily fatigue.',
        icon: 'Heart',
        tag: 'Hemoglobin Support',
      },
      {
        title: 'No Artificial Sugar',
        description: 'Free from chemical syrups, refined white sugar, trans fats, or synthetic preservatives.',
        icon: 'ShieldOff',
        tag: 'Pure Desi Goodness',
      },
    ],
  },

  // 8. Brown Bread Peanut Butter Banana Sandwich
  'brown-bread-peanut-butter-banana-sandwich': {
    slug: 'brown-bread-peanut-butter-banana-sandwich',
    name: 'Brown Bread Peanut Butter Banana Sandwich',
    headline: 'Artisanal Whole Wheat Power Breakfast',
    tagline: '100% whole grain brown bread layered with stone-ground unsweetened peanut butter and fresh banana slices.',
    benefits: [
      {
        title: 'High Protein',
        description: 'Creamy slow-roasted peanut butter delivers hearty protein for sustained satiety.',
        icon: 'Dumbbell',
        tag: 'Muscle Recovery',
      },
      {
        title: 'Healthy Breakfast',
        description: 'Complete macronutrient profile of complex carbs, clean fats, and protein.',
        icon: 'Sun',
        tag: 'Balanced Morning Fuel',
      },
      {
        title: 'Good Energy Source',
        description: 'Potassium-rich bananas and whole wheat carbohydrates maintain endurance through busy mornings.',
        icon: 'Zap',
        tag: 'Clean Potassium Fuel',
      },
      {
        title: 'Rich in Fiber',
        description: 'Whole wheat germ and bran keep your digestion smooth and comfortable throughout the day.',
        icon: 'Leaf',
        tag: 'Whole Grain Fiber',
      },
    ],
  },

  // 9. Healthy Oats
  'healthy-oats': {
    slug: 'healthy-oats',
    name: 'Healthy Oats',
    headline: 'Nutrient-Dense Wholesome Grain Bowl',
    tagline: 'Whole rolled jumbo oats enriched with almonds, walnuts, chia seeds, and berries.',
    benefits: [
      {
        title: 'High Fiber',
        description: 'Rich in soluble beta-glucan fiber proven to maintain healthy digestion and blood sugar.',
        icon: 'Activity',
        tag: 'Beta-Glucan Fiber',
      },
      {
        title: 'Heart Healthy',
        description: 'Clinically associated with lower LDL cholesterol and optimized cardiovascular function.',
        icon: 'Heart',
        tag: 'Cardio Protective',
      },
      {
        title: 'Keeps You Full',
        description: 'Slow-digesting complex carbohydrates satisfy appetite for hours, preventing binge snacking.',
        icon: 'Clock',
        tag: '4+ Hours Satiety',
      },
      {
        title: 'Supports Digestion',
        description: 'Gentle, soothing dietary bulk supports optimal gastrointestinal gut flora balance.',
        icon: 'ShieldCheck',
        tag: 'Gentle Gut Transit',
      },
    ],
  },

  // 10. Fresh Healthy Salad
  'fresh-healthy-salad': {
    slug: 'fresh-healthy-salad',
    name: 'Fresh Healthy Salad',
    headline: 'Farm-To-Table Crisp Organic Bowl',
    tagline: 'Hand-picked local Kolhapur greens, garden vegetables, and cold-pressed citrus herb vinaigrette.',
    benefits: [
      {
        title: 'Fresh Vegetables',
        description: 'Crisp cucumbers, baby tomatoes, bell peppers, and tender microgreens picked daily.',
        icon: 'Leaf',
        tag: 'Crisp Farm Harvest',
      },
      {
        title: 'Rich in Vitamins',
        description: 'Live enzymes, Vitamin A, Vitamin C, Vitamin K, and active bioflavonoids in every forkful.',
        icon: 'Sun',
        tag: 'Raw Enzyme Power',
      },
      {
        title: 'Low Calories',
        description: 'Volumetric, nutrient-dense nutrition that keeps you light, agile, and energized.',
        icon: 'Scale',
        tag: 'Calorie Conscious',
      },
      {
        title: 'Naturally Healthy',
        description: 'Zero artificial preservatives, zero refined dressings, 100% pure raw botanical wellness.',
        icon: 'Sparkles',
        tag: '100% Pure & Raw',
      },
    ],
  },
};

/**
 * Helper to retrieve benefit data by slug or product name
 */
export function getHealthBenefits(slugOrName: string): ProductHealthBenefits {
  const normalized = slugOrName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  
  if (HEALTH_BENEFITS_MAP[normalized]) {
    return HEALTH_BENEFITS_MAP[normalized];
  }

  // Fallback match by keywords
  if (normalized.includes('gulachi') || normalized.includes('tiranga-green')) {
    return HEALTH_BENEFITS_MAP['gulachi-green-tea'];
  }
  if (normalized.includes('honey')) {
    return HEALTH_BENEFITS_MAP['honey-green-tea'];
  }
  if (normalized.includes('lemon')) {
    return HEALTH_BENEFITS_MAP['lemon-green-tea'];
  }
  if (normalized.includes('coffee')) {
    return HEALTH_BENEFITS_MAP['black-coffee'];
  }
  if (normalized.includes('sprout')) {
    return HEALTH_BENEFITS_MAP['sprouts-bhel'];
  }
  if (normalized.includes('peanut') && normalized.includes('laddu')) {
    return HEALTH_BENEFITS_MAP['peanuts-with-jaggery-laddu'];
  }
  if (normalized.includes('sandwich') || normalized.includes('bread')) {
    return HEALTH_BENEFITS_MAP['brown-bread-peanut-butter-banana-sandwich'];
  }
  if (normalized.includes('oat')) {
    return HEALTH_BENEFITS_MAP['healthy-oats'];
  }
  if (normalized.includes('salad')) {
    return HEALTH_BENEFITS_MAP['fresh-healthy-salad'];
  }
  if (normalized.includes('tea')) {
    return HEALTH_BENEFITS_MAP['green-tea'];
  }

  return HEALTH_BENEFITS_MAP['green-tea'];
}
