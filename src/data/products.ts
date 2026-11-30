import { Product } from '../types';
import { SOFA_SIZES, SOFA_STYLES, SOFA_HANDRESTS, BEDSHEET_SIZES, BEDSHEET_STYLES, BEDSHEET_PILLOW_OPTIONS } from '../utils/pricing';

export const PRODUCTS: Product[] = [
  // SOFA COVERS (As requested from kachchaaam.com sample)
  {
    id: 'sofa-01',
    name: 'Kachcha Aam Signature Ruffle Sofa Slipcover',
    hindiName: 'कच्चा आम रफ़ल सोफा कवर',
    category: 'sofa-cover',
    price: 1199, // Base price for 1 Seater; 4 Seater = 3199.00 exactly as in screenshot!
    originalPrice: 4499,
    rating: 5.0,
    reviewCount: 184,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop', // Sofa cover
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Transform your couch into a statement dopamine masterpiece! Handcrafted in small batches with romantic multi-tier gathered cotton ruffles, anti-slip tuck-in flaps, and optional handrest sleeves. Exactly as seen on kachchaaam.com.',
    craftTechnique: 'Gathered Cotton Ruffle Craft with Kantha Accent Piping',
    fabric: 'Pre-washed Heavy Slub Cotton (Breathable, Non-Skid & Machine Washable)',
    sizes: SOFA_SIZES,
    availableStyles: SOFA_STYLES,
    availableHandrests: SOFA_HANDRESTS,
    dimensions: 'Custom tailored to sofa configuration',
    colors: ['Kachcha Aam Yellow', 'Rani Pink', 'Sage Green', 'Natural Oatmeal'],
    features: [
      'Tailored for 1 Seater all the way to 3+2+1+1 Sectionals',
      'Available in Only Seat, Combined, or Separate Back & Seat styles',
      'Optional matching padded handrest wraps',
      'Deep tuck-in grippers prevent slipping during movie nights'
    ],
    careInstructions: [
      'Machine wash cold on gentle cycle',
      'Mild detergent, line dry in shade',
      'Warm iron on ruffles if desired'
    ],
    artisanName: 'Priya & Gurugram Artisan Collective',
    artisanLocation: 'Gurugram / Barmer Artisan Hub',
    inStock: true,
    stockCount: 22,
    isBestseller: true,
    isTrending: true
  },
  {
    id: 'sofa-02',
    name: 'Dopamine Kantha Quilted Reversible Sofa Protector',
    hindiName: 'कांथा रिवर्सिबल सोफा रक्षक',
    category: 'sofa-cover',
    price: 1299,
    originalPrice: 4799,
    rating: 4.9,
    reviewCount: 138,
    images: [
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Triple-layer quilted sofa protector covered in dense running Bengal Kantha stitches. Protects your expensive couch from pet fur, spills, and kids while elevating living room aesthetics.',
    craftTechnique: 'Dense Bengal Kantha Stitch Quilted Interlining',
    fabric: 'Double-Layered 100% Breathable Cotton with Anti-Skid Backing',
    sizes: SOFA_SIZES,
    availableStyles: SOFA_STYLES,
    availableHandrests: SOFA_HANDRESTS,
    dimensions: 'Configured by seat count',
    colors: ['Indigo & Mustard', 'Blush Rose & Terracotta'],
    features: [
      '100% Pet-friendly & scratch-resistant cotton weave',
      'Reversible design gives 2 instant looks in one',
      'Elastic under-couch tie cords included'
    ],
    careInstructions: ['Normal machine wash. Dries quickly.'],
    artisanName: 'Shampa Bibi & Group',
    artisanLocation: 'Shantiniketan, Bengal',
    inStock: true,
    stockCount: 15,
    isNewArrival: true
  },

  // HANDCRAFTED BEDSHEETS (Updated with Style & Pillow options)
  {
    id: 'bed-01',
    name: 'Gulabi Bahaar Kantha Pure Mulmul Bedsheet',
    hindiName: 'गुलाबी बहार कांथा चादर',
    category: 'bedsheet',
    price: 1999, // Base price for Single Flat Sheet
    originalPrice: 3499,
    rating: 5.0,
    reviewCount: 230,
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Over 65,000 hand-done Kantha running stitches across premium pure mulmul cotton. Available in Flat Sheet or Fitted Elastic style tailored to your exact mattress depth (up to 12 inches), with choice of matching pillow covers.',
    craftTechnique: 'Bengal Kantha Running Stitch Embroidery',
    fabric: 'Superfine 100% Breathable Mulmul Cotton (300 Thread Count feel)',
    sizes: BEDSHEET_SIZES,
    availableStyles: BEDSHEET_STYLES,
    availablePillowOptions: BEDSHEET_PILLOW_OPTIONS,
    dimensions: 'King: 108 x 108 inches / Queen: 90 x 108 inches / Single: 60 x 90 inches',
    colors: ['Vintage Rose & Sage', 'Raw Mango & Indigo'],
    features: [
      'Takes 18 working days per bedsheet to hand-stitch',
      'Choose Flat or 360° All-Around Fitted Elastic edge',
      'Gets softer and cozier with every wash',
      'Hypoallergenic & cooling natural weave'
    ],
    careInstructions: [
      'Machine wash gentle cycle in cold water',
      'Line dry in semi-shade to preserve stitch luster'
    ],
    artisanName: 'Shampa & Protima Bibi Collective',
    artisanLocation: 'Shantiniketan, West Bengal',
    inStock: true,
    stockCount: 14,
    isBestseller: true,
    isTrending: true
  },
  {
    id: 'bed-02',
    name: 'Jaipur Bagru Hand-Block & Ari-Embroidered Bedsheet',
    hindiName: 'जयपुर बगरू प्रिंट चादर',
    category: 'bedsheet',
    price: 1899,
    originalPrice: 2999,
    rating: 4.8,
    reviewCount: 168,
    images: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Crafted with teakwood wooden blocks and natural vegetable dyes, highlighted with hand-embroidered mirror centers and running stitches.',
    craftTechnique: 'Bagru Mud Resist Block Print + Ari Needle Work',
    fabric: '100% Cotton Sheeting Fabric',
    sizes: BEDSHEET_SIZES,
    availableStyles: BEDSHEET_STYLES,
    availablePillowOptions: BEDSHEET_PILLOW_OPTIONS,
    dimensions: 'King / Queen / Single',
    colors: ['Indigo & Mustard', 'Madder Red & Rust'],
    features: [
      'Colours extracted from pomegranate rind, indigo and madder root',
      'Available with all-around elastic fitted corners',
      'Shrink-resistant pre-shrunk cotton'
    ],
    careInstructions: ['Wash dark colours separately in cold water for first 2 washes.'],
    artisanName: 'Mohan Lal Chippa',
    artisanLocation: 'Bagru, Rajasthan',
    inStock: true,
    stockCount: 12,
    isNewArrival: true
  },
  {
    id: 'bed-03',
    name: 'Chanderi Whisper Hand-Embroidered Summer Dohar',
    hindiName: 'चंदेरी विस्पर समर दोहर',
    category: 'bedsheet',
    price: 1699,
    originalPrice: 2699,
    rating: 4.9,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Triple-layer mulmul AC quilt dohar blanket featuring hand-embroidered floral buttis and contrast piping with cute corner tassels.',
    craftTechnique: 'Phulkari Floral Butti Embroidery & Hand Fluting',
    fabric: '3 Layers of Feathery 100% Mulmul Cotton',
    sizes: BEDSHEET_SIZES,
    availableStyles: BEDSHEET_STYLES,
    availablePillowOptions: BEDSHEET_PILLOW_OPTIONS,
    dimensions: 'Double (90 x 100 inches) / Single (60 x 90 inches)',
    colors: ['Soft Mint Green', 'Blush Coral', 'Sunshine Ochre'],
    features: [
      'Ultra-lightweight ideal for AC rooms and mild Indian winters',
      'Reversible with 2 contrasting moods',
      'Hand-stitched perimeter with playful fringes'
    ],
    careInstructions: ['Gentle cycle cold wash. Dry flat or line dry.'],
    artisanName: 'Gurpreet Kaur',
    artisanLocation: 'Patiala, Punjab',
    inStock: true,
    stockCount: 9
  },

  // CUSHION COVERS
  {
    id: 'cush-01',
    name: 'Kachcha Aam Dhani Pompom Cushion Cover',
    hindiName: 'कच्चा आम धानी तकिया',
    category: 'cushion',
    price: 699,
    originalPrice: 999,
    rating: 4.9,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Infuse raw dopamine into your sofa! Hand-embroidered with raw mango yellow & sage green motifs, bordered with chunky oversized wool pompoms lovingly hand-rolled by village craftswomen.',
    craftTechnique: 'Aari & Kashmiri Crewel Embroidery with Hand-rolled Pompoms',
    fabric: '100% Textured Slub Cotton (Pre-washed)',
    sizes: ['16x16 inches', '18x18 inches', '20x20 inches'],
    dimensions: '16 x 16 inches (40x40 cm)',
    colors: ['Mango Yellow', 'Sage Green', 'Rani Pink'],
    features: [
      'Oversized handcrafted wool pompoms on all 4 corners',
      'Concealed heavy-duty YKK zipper back',
      'Double stitched seam for wash durability',
      'Hypoallergenic dyed threads'
    ],
    careInstructions: [
      'Gentle hand wash in cold water with mild detergent',
      'Dry in shade inside-out to protect embroidery luster'
    ],
    artisanName: 'Kamla Devi & Group',
    artisanLocation: 'Barmer, Rajasthan',
    inStock: true,
    stockCount: 14,
    isBestseller: true,
    isTrending: true,
    pompomDetails: '16 oversized dual-tone wool pompoms'
  },
  {
    id: 'cush-02',
    name: 'Rani Bagh Floral Chikankari Ruffle Cushion',
    hindiName: 'रानी बाग चिकनकारी कुशन',
    category: 'cushion',
    price: 799,
    originalPrice: 1199,
    rating: 5.0,
    reviewCount: 98,
    images: [
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A celebration of Lucknowi shadow-work Chikankari paired with a joyful two-inch gathered ruffle edge in playful vibrant Rani Pink.',
    craftTechnique: 'Pure Lucknow Chikankari Hand-Embroidery with Scallop Ruffle',
    fabric: 'Organic Mulmul & Cotton Linen',
    sizes: ['16x16 inches', '18x18 inches'],
    dimensions: '18 x 18 inches (45x45 cm)',
    colors: ['Rani Pink', 'Ivory Cream'],
    features: [
      'Exquisite Bakhiya and Phanda stitch details',
      'Romantic 2-inch gathered cotton ruffles',
      'Envelope style back with handcrafted potli button loop'
    ],
    careInstructions: ['Dry clean first wash recommended, thereafter gentle hand wash.'],
    artisanName: 'Shabana Bano',
    artisanLocation: 'Kakori, Lucknow (UP)',
    inStock: true,
    stockCount: 8,
    isBestseller: true
  },
  {
    id: 'cush-03',
    name: 'Kutch Shisha Mirror-Work Boho Cushion Set (Pair)',
    hindiName: 'कच्छ शीशा वर्क तकिया सेट',
    category: 'cushion',
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviewCount: 64,
    images: [
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Set of two festive cushions embedded with authentic real glass shisha mirrors held by colorful chain stitches. Catches sunlight and fills the room with dancing sparkles.',
    craftTechnique: 'Authentic Rabari Mirror Work & Herringbone Stitches',
    fabric: 'Heavy Duck Cotton Canvas with Cotton Backing',
    sizes: ['16x16 inches (Set of 2)'],
    dimensions: '16 x 16 inches each',
    colors: ['Terracotta Rust', 'Mustard Gold', 'Teal Blue'],
    features: [
      'Hand-locked authentic glass mirrors that never fall out',
      'Includes 2 matching cushion covers',
      'Tassel corners in contrasting threads'
    ],
    careInstructions: ['Spot clean or dry clean only to preserve mirror shine.'],
    artisanName: 'Geeta Ben Rabari',
    artisanLocation: 'Bhuj, Kutch (Gujarat)',
    inStock: true,
    stockCount: 6,
    isTrending: true
  },
  {
    id: 'cush-04',
    name: 'Genda Phool Marigold Tufted Cushion',
    hindiName: 'गेंदा फूल टफ्टेड कुशन',
    category: 'cushion',
    price: 849,
    originalPrice: 1250,
    rating: 4.9,
    reviewCount: 112,
    images: [
      'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Warm, plush and radiant like Indian festive marigolds! Hand-punched tufting with embroidered green leaves and playful side tassels.',
    craftTechnique: 'Punch Needle Tufting & Satin Stitch Embroidery',
    fabric: '100% Unbleached Heavy Cotton',
    sizes: ['18x18 inches'],
    dimensions: '18 x 18 inches',
    colors: ['Marigold Orange', 'Sunflower Yellow'],
    features: [
      'Velvety 3D textured punch embroidery',
      'Four fluffy corner cotton tassels',
      'Concealed zipper'
    ],
    careInstructions: ['Dry clean or light vacuum. Spot clean spills immediately.'],
    artisanName: 'Aarti Sharma',
    artisanLocation: 'Jaipur, Rajasthan',
    inStock: true,
    stockCount: 11,
    isNewArrival: true
  },

  // TABLE COVERS & RUNNERS
  {
    id: 'tbl-01',
    name: 'Dastarkhwan Heritage 6-Seater Embroidered Table Cover',
    hindiName: 'दस्तरख़्वान हेरिटेज टेबल कवर',
    category: 'table-cover',
    price: 1499,
    originalPrice: 2199,
    rating: 4.9,
    reviewCount: 120,
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Transform family dinners into grand memories. Hand-embroidered central medallion with ornate botanical borders and hand-tied corner tassels on heavy linen-blend cotton.',
    craftTechnique: 'Zardozi-inspired Cotton Thread Embroidery & Tassels',
    fabric: 'Heavy Duck Cotton Canvas (Drape-perfect, doesn’t slide)',
    sizes: ['6 Seater (60 x 90 inches)', '8 Seater (60 x 108 inches)', '4 Seater Round (60 inch dia)'],
    dimensions: '60 x 90 inches (152 x 228 cm)',
    colors: ['Warm Terracotta', 'Olive Sage', 'Indigo Khadi'],
    features: [
      'Heavy weight prevents dining tableware from slipping',
      'Colorfast threads tested against hot tea and curry drops',
      'Hand-tied cotton pompom tassels on each corner'
    ],
    careInstructions: ['Wipe clean or machine wash cold on delicate cycle. Warm iron on reverse.'],
    artisanName: 'Farida Begum',
    artisanLocation: 'Rampur, Uttar Pradesh',
    inStock: true,
    stockCount: 15,
    isBestseller: true
  },
  {
    id: 'tbl-02',
    name: 'Citrus Scallop Embroidered Table Runner & Napkins',
    hindiName: 'सिट्रस स्कैलप टेबल रनर सेट',
    category: 'table-cover',
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviewCount: 79,
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Set contains 1 long table runner with scalloped edges embroidered with lemon & raw mango vines, plus 4 matching embroidered cotton dinner napkins.',
    craftTechnique: 'Chain Stitch Botanical Embroidery with Scallop Cutwork',
    fabric: 'Pure Structured Slub Linen',
    sizes: ['Runner 14 x 72 inches + 4 Napkins (16x16 inches)'],
    dimensions: 'Runner: 14 x 72 inches, 4 Napkins',
    colors: ['Lime & Lemon Yellow', 'Ivory Cream Base'],
    features: [
      'Includes 1 runner + 4 embroidered cloth napkins',
      'Scalloped perimeter gives a European bistro meets Indian artisan look',
      'Reusable, eco-friendly luxury dining'
    ],
    careInstructions: ['Hand wash or quick machine wash. Steam press while damp.'],
    artisanName: 'Rina Mondal',
    artisanLocation: 'Murshidabad, West Bengal',
    inStock: true,
    stockCount: 10,
    isTrending: true
  },

  // FRIDGE COVERS & APPLIANCE ACCESSORIES
  {
    id: 'frd-01',
    name: 'Rasoi Rani 6-Pocket Embroidered Fridge Top Cover',
    hindiName: 'रसोई रानी फ्रिज टॉप कवर',
    category: 'fridge-cover',
    price: 499,
    originalPrice: 799,
    rating: 4.9,
    reviewCount: 310,
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'The viral Indian kitchen essential! Thick quilted top protect your refrigerator surface from dust, scratches, and oil splatters, with 6 deep embroidered storage pockets for grocery bills, spoons, pens, and scissors.',
    craftTechnique: 'Quilted Kantha Stitch with Vegetable Motifs & Hanging Tassels',
    fabric: 'High-Density 3-Layer Quilted Cotton with Anti-Skid Foam Core',
    sizes: ['Universal Single/Double Door (39 x 21 inches)', 'Side-by-Side Large (48 x 24 inches)'],
    dimensions: '39 x 21 inches (99 x 53 cm) with 6 pockets',
    colors: ['Raw Mango Yellow', 'Rani Pink Floral', 'Kitchen Teal'],
    features: [
      '3 utility pockets on each side (6 pockets total)',
      'Water-repellent inner foam layer shields appliance paint',
      'Hand-stitched hanging thread tassels along pocket trims',
      'Machine washable without losing stiffness'
    ],
    careInstructions: ['Normal machine wash or hand wash with soap powder. Hang dry.'],
    artisanName: 'Sunita & Kavita Soni',
    artisanLocation: 'Indore, Madhya Pradesh',
    inStock: true,
    stockCount: 28,
    isBestseller: true,
    isTrending: true
  },
  {
    id: 'frd-02',
    name: 'Gulab Bagh Fridge Top Cover + 2 Handle Protectors Combo',
    hindiName: 'गुलाब बाग फ्रिज कवर कॉम्बो',
    category: 'fridge-cover',
    price: 649,
    originalPrice: 999,
    rating: 4.8,
    reviewCount: 195,
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Complete kitchen makeover combo! Includes 1 quilted 6-pocket top cover plus 2 Velcro-lock fridge handle covers embroidered with cheerful red roses and green paisleys.',
    craftTechnique: 'Floral Satin Stitch Embroidery & Cord Piping',
    fabric: 'Pure Cotton with Quilted Interlining',
    sizes: ['Standard Refrigerator Universal Fit'],
    dimensions: 'Top Cover: 39x22 inches, 2 Handles: 12x6 inches',
    colors: ['Pistachio Green & Crimson', 'Mustard & Royal Navy'],
    features: [
      'Keeps fridge handles smudge-free and clean from wet kitchen fingers',
      'Strong industrial Velcro straps on handle wraps',
      'Soft padding prevents metallic clanking noises'
    ],
    careInstructions: ['Wash handles and cover together on cold wash cycle.'],
    artisanName: 'Meenakshi Rathore',
    artisanLocation: 'Udaipur, Rajasthan',
    inStock: true,
    stockCount: 19,
    isNewArrival: true
  },
  {
    id: 'frd-03',
    name: 'Pippali Paisley Heavy Quilted Microwave & Oven Mat',
    hindiName: 'पिप्पली पैस्ले ओवन व फ्रिज मैट',
    category: 'fridge-cover',
    price: 429,
    originalPrice: 650,
    rating: 4.7,
    reviewCount: 84,
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Heat-resistant, quilted appliance runner mat with intricate paisley embroidery. Perfect for microwave ovens, mini-bars, washing machines, or fridge tops.',
    craftTechnique: 'Odisha Pippali Appliqué & Chain Stitch',
    fabric: 'Double-Layered Thick Duck Canvas Cotton',
    sizes: ['Standard (36 x 18 inches)'],
    dimensions: '36 x 18 inches',
    colors: ['Terracotta Coral', 'Saffron Yellow'],
    features: [
      'Heat resistant up to 120°C',
      'Protects appliances from appliance feet scratches and dust',
      '4 side storage pockets for spice pouches, recipes & tongs'
    ],
    careInstructions: ['Hand wash with gentle detergent.'],
    artisanName: 'Santosh Pradhan',
    artisanLocation: 'Pipli, Odisha',
    inStock: true,
    stockCount: 14
  }
];

export const COUPONS: { [code: string]: { discountPercent?: number; flatDiscount?: number; minOrder: number; desc: string } } = {
  'FIRST10': { discountPercent: 10, minOrder: 500, desc: '10% OFF on your first handcrafted order' },
  'ARTISANLOVE': { flatDiscount: 300, minOrder: 1500, desc: '₹300 OFF on orders above ₹1,500' },
  'FESTIVE20': { discountPercent: 20, minOrder: 2500, desc: '20% OFF on bulk festive home decor orders above ₹2,500' }
};
