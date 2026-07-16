import { Product } from "@/types/product.types";
import { Review } from "@/types/review.types";

const rawCategories = [
  // 1. Featured
  {
    category: "Featured",
    subcategory: "New Arrivals",
    items: [
      { name: "LYSEE Premium Oversized Tee", price: 1299, compareAtPrice: 1999, isNew: true },
      { name: "Minimalist Scorpion Graphic Tee", price: 999, compareAtPrice: 1499, isNew: true },
      { name: "Signature Heritage Polo", price: 1499, compareAtPrice: 1999, isNew: true },
      { name: "Core Streetwear Hoodie", price: 1999, compareAtPrice: 2999, isNew: true },
      { name: "Luxe Knit Loungewear Set", price: 2499, compareAtPrice: 3999, isNew: true }
    ]
  },
  {
    category: "Featured",
    subcategory: "Best Sellers",
    items: [
      { name: "Classic Logo Pique Polo", price: 1199, compareAtPrice: 1799, isBestSeller: true },
      { name: "Heavyweight Drop Shoulder Tee", price: 1499, compareAtPrice: 2199, isBestSeller: true },
      { name: "Everyday Comfort Gym Shorts", price: 799, compareAtPrice: 1199, isBestSeller: true },
      { name: "Vintage Wash Denim Jacket", price: 2999, compareAtPrice: 4499, isBestSeller: true },
      { name: "Essential Fleece Sweatshirt", price: 1799, compareAtPrice: 2699, isBestSeller: true }
    ]
  },
  {
    category: "Featured",
    subcategory: "Trending Now",
    items: [
      { name: "Acid Wash Retro Tee", price: 1399, compareAtPrice: 1999, isTrending: true },
      { name: "Urban Explorer Cargo Pants", price: 1899, compareAtPrice: 2799, isTrending: true },
      { name: "Bold Typography Statement Hoodie", price: 2199, compareAtPrice: 3299, isTrending: true },
      { name: "Performance Athletics Tee", price: 999, compareAtPrice: 1499, isTrending: true },
      { name: "Luxe Suede Bomber Jacket", price: 3499, compareAtPrice: 5499, isTrending: true }
    ]
  },
  {
    category: "Featured",
    subcategory: "Limited Edition",
    items: [
      { name: "LYSEE Scorpion Golden Thread Tee", price: 1999, compareAtPrice: 2999, isLimitedEdition: true },
      { name: "Celestial Constellation Embroidered Hoodie", price: 2999, compareAtPrice: 4499, isLimitedEdition: true },
      { name: "Hand-Numbered Indigo Selvedge Jeans", price: 3499, compareAtPrice: 4999, isLimitedEdition: true },
      { name: "Artist Series Abstract Print Tee", price: 1499, compareAtPrice: 2299, isLimitedEdition: true },
      { name: "Cyberpunk Metallic Windbreaker", price: 2499, compareAtPrice: 3799, isLimitedEdition: true }
    ]
  },
  {
    category: "Featured",
    subcategory: "Ready to Ship",
    items: [
      { name: "Swift Delivery Black Tee", price: 899, compareAtPrice: 1299, isReadyToShip: true },
      { name: "Instant Comfort Grey Joggers", price: 1299, compareAtPrice: 1899, isReadyToShip: true },
      { name: "Express Classic White Shirt", price: 1499, compareAtPrice: 2199, isReadyToShip: true },
      { name: "Rapid Response Navy Polo", price: 1199, compareAtPrice: 1699, isReadyToShip: true },
      { name: "Direct Comfort Lounge Hoodie", price: 1799, compareAtPrice: 2499, isReadyToShip: true }
    ]
  },
  // 2. T-Shirts & Apparel
  {
    category: "T-Shirts & Apparel",
    subcategory: "Oversized T-Shirts",
    items: [
      { name: "Oversized Essential Tee", price: 1199, compareAtPrice: 1799 },
      { name: "Heavyweight Oversized Tee", price: 1399, compareAtPrice: 1999 },
      { name: "Vintage Oversized Tee", price: 1299, compareAtPrice: 1899 },
      { name: "Everyday Oversized Tee", price: 999, compareAtPrice: 1499 },
      { name: "Premium Oversized Tee", price: 1499, compareAtPrice: 2199 }
    ]
  },
  {
    category: "T-Shirts & Apparel",
    subcategory: "Regular Fit",
    items: [
      { name: "Classic Fit Cotton Tee", price: 899, compareAtPrice: 1299 },
      { name: "Essential Crewneck Regular Tee", price: 799, compareAtPrice: 1199 },
      { name: "Tailored Fit Everyday Tee", price: 999, compareAtPrice: 1499 },
      { name: "Signature Regular Fit Tee", price: 1099, compareAtPrice: 1599 },
      { name: "Vintage Regular Fit Tee", price: 1199, compareAtPrice: 1799 }
    ]
  },
  {
    category: "T-Shirts & Apparel",
    subcategory: "Polo T-Shirts",
    items: [
      { name: "Premium Pique Polo", price: 1299, compareAtPrice: 1899 },
      { name: "Retro Striped Cotton Polo", price: 1399, compareAtPrice: 1999 },
      { name: "Active-Dry Golf Polo", price: 1499, compareAtPrice: 2199 },
      { name: "Mercerized Cotton Luxury Polo", price: 1799, compareAtPrice: 2699 },
      { name: "Signature Tailored Fit Polo", price: 1499, compareAtPrice: 2299 }
    ]
  },
  {
    category: "T-Shirts & Apparel",
    subcategory: "Hoodies",
    items: [
      { name: "Cozy French Terry Hoodie", price: 1899, compareAtPrice: 2799 },
      { name: "Heavyweight Premium Pullover", price: 2199, compareAtPrice: 3299 },
      { name: "Tech-Fleece Athleisure Hoodie", price: 2499, compareAtPrice: 3799 },
      { name: "Vintage Acid-Wash Hoodie", price: 2299, compareAtPrice: 3499 },
      { name: "Streetwear Oversized Hoodie", price: 2399, compareAtPrice: 3599 }
    ]
  },
  {
    category: "T-Shirts & Apparel",
    subcategory: "Sweatshirts",
    items: [
      { name: "Everyday Crewneck Sweatshirt", price: 1499, compareAtPrice: 2299 },
      { name: "Vintage Varsity Pullover", price: 1699, compareAtPrice: 2499 },
      { name: "Ultra-Soft Fleece Sweatshirt", price: 1599, compareAtPrice: 2399 },
      { name: "Classic Colorblock Sweatshirt", price: 1799, compareAtPrice: 2699 },
      { name: "Minimalist French Terry Sweatshirt", price: 1699, compareAtPrice: 2499 }
    ]
  },
  // 3. Sports & Teamwear
  {
    category: "Sports & Teamwear",
    subcategory: "Sports Jerseys",
    items: [
      { name: "Elite Team Soccer Jersey", price: 1199, compareAtPrice: 1799 },
      { name: "Rapid-Dry Basketball Jersey", price: 1099, compareAtPrice: 1599 },
      { name: "Championship Athletic Jersey", price: 1299, compareAtPrice: 1899 },
      { name: "Pro Club Training Jersey", price: 999, compareAtPrice: 1499 },
      { name: "Vintage Retro Team Jersey", price: 1399, compareAtPrice: 1999 }
    ]
  },
  {
    category: "Sports & Teamwear",
    subcategory: "Gym Wear",
    items: [
      { name: "Compression Athletic Tee", price: 899, compareAtPrice: 1299 },
      { name: "High-Performance Workout Shorts", price: 799, compareAtPrice: 1199 },
      { name: "Seamless Dry-Fit Gym Tank", price: 699, compareAtPrice: 999 },
      { name: "Breathable Gym Training Hoodie", price: 1799, compareAtPrice: 2599 },
      { name: "Performance Compression Tights", price: 999, compareAtPrice: 1499 }
    ]
  },
  {
    category: "Sports & Teamwear",
    subcategory: "Cricket Jerseys",
    items: [
      { name: "Classic White Test Match Jersey", price: 1299, compareAtPrice: 1899 },
      { name: "Premium ODI Performance Jersey", price: 1499, compareAtPrice: 2299 },
      { name: "T20 League Custom Cricket Jersey", price: 1399, compareAtPrice: 1999 },
      { name: "Pro Net Practice Training Jersey", price: 1099, compareAtPrice: 1599 },
      { name: "Elite Cricket Supporters Jersey", price: 999, compareAtPrice: 1499 }
    ]
  },
  {
    category: "Sports & Teamwear",
    subcategory: "Football Jerseys",
    items: [
      { name: "Home Club Match Jersey", price: 1399, compareAtPrice: 1999 },
      { name: "Away Stadium Football Jersey", price: 1299, compareAtPrice: 1899 },
      { name: "Elite Player Match Jersey", price: 1599, compareAtPrice: 2499 },
      { name: "Training Ground Pre-Match Jersey", price: 1099, compareAtPrice: 1599 },
      { name: "Pro Goalkeeper Protective Jersey", price: 1699, compareAtPrice: 2599 }
    ]
  },
  {
    category: "Sports & Teamwear",
    subcategory: "Team Uniforms",
    items: [
      { name: "Unified Club Tracksuit", price: 2999, compareAtPrice: 4499 },
      { name: "Premium Team Presentation Polo", price: 1299, compareAtPrice: 1899 },
      { name: "Multi-Sport Squad Jersey Set", price: 1999, compareAtPrice: 2999 },
      { name: "Warm-Up Athletic Jacket", price: 1799, compareAtPrice: 2599 },
      { name: "Pro Team Matchday Shorts", price: 799, compareAtPrice: 1199 }
    ]
  },
  // 4. Custom Printing
  {
    category: "Custom Printing",
    subcategory: "Text Printing",
    items: [
      { name: "Personalized Quote Tee", price: 899, compareAtPrice: 1299 },
      { name: "Custom Slogan Crewneck", price: 1399, compareAtPrice: 1999 },
      { name: "Custom Name & Number Tee", price: 999, compareAtPrice: 1499 },
      { name: "Bespoke Typography Sweatshirt", price: 1599, compareAtPrice: 2299 },
      { name: "Custom Monogram Polo", price: 1299, compareAtPrice: 1899 }
    ]
  },
  {
    category: "Custom Printing",
    subcategory: "Logo Printing",
    items: [
      { name: "Branded Startup Classic Tee", price: 799, compareAtPrice: 1199 },
      { name: "Custom Business Pique Polo", price: 1199, compareAtPrice: 1799 },
      { name: "Team Logo Pullover Hoodie", price: 1899, compareAtPrice: 2799 },
      { name: "Branded Promotional Cap", price: 499, compareAtPrice: 799 },
      { name: "Corporate Logo Premium Softshell", price: 2499, compareAtPrice: 3799 }
    ]
  },
  {
    category: "Custom Printing",
    subcategory: "Photo Printing",
    items: [
      { name: "Full-Color Memory Photo Tee", price: 999, compareAtPrice: 1499 },
      { name: "Customized Graphic Photo Hoodie", price: 1999, compareAtPrice: 2999 },
      { name: "Custom Collage Tribute Sweatshirt", price: 1699, compareAtPrice: 2499 },
      { name: "Personalized Portrait Canvas Tee", price: 1099, compareAtPrice: 1599 },
      { name: "Custom Event Celebration Tee", price: 899, compareAtPrice: 1299 }
    ]
  },
  {
    category: "Custom Printing",
    subcategory: "Embroidery",
    items: [
      { name: "Embroidered Logo Tee", price: 1099, compareAtPrice: 1599 },
      { name: "Premium Embroidered Polo", price: 1499, compareAtPrice: 2199 },
      { name: "Monogram Hoodie", price: 2199, compareAtPrice: 3299 },
      { name: "Embroidered Sweatshirt", price: 1899, compareAtPrice: 2799 },
      { name: "Embroidered Team Jersey", price: 1599, compareAtPrice: 2399 }
    ]
  },
  {
    category: "Custom Printing",
    subcategory: "DTF & Screen Printing",
    items: [
      { name: "Direct-To-Film High Definition Tee", price: 999, compareAtPrice: 1499 },
      { name: "Classic Multi-Color Screen Print Tee", price: 899, compareAtPrice: 1299 },
      { name: "Premium DTF Graphic Hoodie", price: 1999, compareAtPrice: 2999 },
      { name: "Heavyweight Screen Printed Sweatshirt", price: 1699, compareAtPrice: 2499 },
      { name: "Vintage Halftone Screen Print Polo", price: 1299, compareAtPrice: 1899 }
    ]
  },
  // 5. Bulk & Business
  {
    category: "Bulk & Business",
    subcategory: "Corporate Orders",
    items: [
      { name: "Company Polo", price: 799, compareAtPrice: 1199 },
      { name: "Office Uniform Tee", price: 699, compareAtPrice: 999 },
      { name: "Corporate Hoodie", price: 1499, compareAtPrice: 2299 },
      { name: "Employee Kit", price: 2499, compareAtPrice: 3999 },
      { name: "Executive Polo", price: 1199, compareAtPrice: 1799 }
    ]
  },
  {
    category: "Bulk & Business",
    subcategory: "School & College Orders",
    items: [
      { name: "Annual Fest Custom Tee", price: 599, compareAtPrice: 899 },
      { name: "Class Graduation Keepsake Hoodie", price: 1399, compareAtPrice: 1999 },
      { name: "College Club Premium Polo", price: 899, compareAtPrice: 1299 },
      { name: "Varsity Department Sweatshirt", price: 1199, compareAtPrice: 1799 },
      { name: "School Sports Day Team Kit", price: 999, compareAtPrice: 1499 }
    ]
  },
  {
    category: "Bulk & Business",
    subcategory: "Festival & Function Orders",
    items: [
      { name: "Diwali Festive Custom Kurta-Tee", price: 899, compareAtPrice: 1299 },
      { name: "Family Reunion Celebration Tee", price: 699, compareAtPrice: 999 },
      { name: "Music Festival Graphic Tank-Tee", price: 799, compareAtPrice: 1199 },
      { name: "Traditional Custom Print Crewneck", price: 1299, compareAtPrice: 1899 },
      { name: "Wedding Party Souvenir Tee", price: 699, compareAtPrice: 999 }
    ]
  },
  {
    category: "Bulk & Business",
    subcategory: "Brand Merchandise",
    items: [
      { name: "Creator Economy Drop Tee", price: 1099, compareAtPrice: 1599 },
      { name: "Limited Merchandise Streetwear Hoodie", price: 2199, compareAtPrice: 3299 },
      { name: "Brand Ambassador Premium Polo", price: 1399, compareAtPrice: 1999 },
      { name: "Custom Merch Graphic Sweatshirt", price: 1799, compareAtPrice: 2599 },
      { name: "Fans Association Special Cap-Tee", price: 799, compareAtPrice: 1199 }
    ]
  },
  {
    category: "Bulk & Business",
    subcategory: "Get a Free Quote",
    items: [
      { name: "Custom Quote Sample Polo", price: 499, compareAtPrice: 799 },
      { name: "Bulk Custom Print Sample Tee", price: 399, compareAtPrice: 599 },
      { name: "High Volume School Jersey Sample", price: 499, compareAtPrice: 799 },
      { name: "Custom Corporate Hooded Pullover", price: 999, compareAtPrice: 1499 },
      { name: "Premium Embroidered Blazer-Polo", price: 1299, compareAtPrice: 1999 }
    ]
  }
];

let globalId = 1;
const generatedProducts: Product[] = [];

rawCategories.forEach((catGroup) => {
  catGroup.items.forEach((item) => {
    const id = globalId++;
    const slug = item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    
    // Derived values
    const discountPercent = item.compareAtPrice > item.price 
      ? Math.round(((item.compareAtPrice - item.price) / item.compareAtPrice) * 100) 
      : 0;

    const discount = {
      amount: 0,
      percentage: discountPercent
    };

    const rating = parseFloat((4.0 + (id % 11) * 0.1).toFixed(1));
    const reviewCount = 10 + (id % 8) * 15 + (id % 3) * 7;
    const isNew = !!(item as any).isNew;
    const isTrending = !!(item as any).isTrending;
    const isBestSeller = !!(item as any).isBestSeller;
    const isLimitedEdition = !!(item as any).isLimitedEdition;
    const isReadyToShip = !!(item as any).isReadyToShip;

    // Badges
    let badge = "";
    if (isNew) badge = "NEW ARRIVAL";
    else if (isBestSeller) badge = "BEST SELLER";
    else if (isTrending) badge = "TRENDING";
    else if (isLimitedEdition) badge = "LIMITED EDITION";
    else if (isReadyToShip) badge = "READY TO SHIP";

    // Colors & Sizes
    const colorOptions = id % 3 === 0 
      ? ["#000000", "#FFFFFF", "#8C7662", "#1C355E"] 
      : id % 3 === 1 
      ? ["#111827", "#F3F4F6", "#D1D5DB"] 
      : ["#1B365D", "#4B5320", "#7A1C1C"];
    
    const sizes = ["S", "M", "L", "XL", "XXL"];

    // Images cycle through pic1 to pic15
    const imageIndex = ((id - 1) % 15) + 1;
    const srcUrl = `/images/pic${imageIndex}.png`;
    const gallery = [
      `/images/pic${imageIndex}.png`,
      `/images/pic${((imageIndex) % 15) + 1}.png`,
      `/images/pic${((imageIndex + 1) % 15) + 1}.png`
    ];

    // Build product object
    const product: Product = {
      id,
      slug,
      name: item.name,
      title: item.name,
      shortDescription: `Premium ${catGroup.subcategory} from LYSEE. Highly durable, comfortable, and tailored for exceptional daily wear.`,
      description: `Elevate your wardrobe with the LYSEE ${item.name}. Expertly crafted from high-quality materials, this piece features an elegant design combined with maximum comfort. Styled with the premium standards of the LYSEE brand, it's perfect for both casual wear and professional presentation.\n\n• Category: ${catGroup.category}\n• Subcategory: ${catGroup.subcategory}\n• Printing Method: ${catGroup.category === "Custom Printing" ? catGroup.subcategory : "Bespoke Screen Printing"}\n• Materials: 100% Premium Combed Cotton or Specialized Blend\n• Wash Care: Gentle machine wash cold, wash inside out.`,
      category: catGroup.category,
      subcategory: catGroup.subcategory,
      price: item.price,
      compareAtPrice: item.compareAtPrice,
      rating,
      reviewCount,
      badge,
      isNew,
      isNewArrival: isNew || id <= 5, // make sure first subcategory gets isNewArrival flag for slider
      isTrending,
      isBestSeller,
      isLimitedEdition: isLimitedEdition || id === 16 || id === 17 || id === 18,
      isReadyToShip,
      colors: colorOptions,
      availableColors: colorOptions,
      sizes,
      availableSizes: sizes,
      material: catGroup.category === "Sports & Teamwear" ? "Dry-Fit Polyester" : "100% Premium Combed Cotton",
      fabric: catGroup.category === "Sports & Teamwear" ? "Dry-Fit Performance Fabric" : "Premium 240 GSM Combed Cotton",
      printingMethod: catGroup.category === "Custom Printing" ? catGroup.subcategory : "High Density Screen Printing",
      printType: catGroup.category === "Custom Printing" ? catGroup.subcategory : "High Density Screen Printing",
      stock: 45 + (id % 7) * 8,
      sku: `LYS-${catGroup.category.slice(0, 3).toUpperCase()}-${id.toString().padStart(3, "0")}`,
      images: gallery,
      srcUrl,
      gallery,
      discount,
      fit: "Relaxed Fit",
      returnWindow: 7,
      countryOfOrigin: "India"
    };

    generatedProducts.push(product);
  });
});

export const allProducts: Product[] = generatedProducts;
export const newArrivalsData: Product[] = generatedProducts.slice(0, 5);
export const topSellingData: Product[] = generatedProducts.slice(5, 10);
export const relatedProductData: Product[] = generatedProducts.slice(10, 15);

export const reviewsData: Review[] = [
  {
    id: 1,
    user: "Ananya S.",
    content:
      '"Finding high-quality, minimal pieces that fit the Indian summer perfectly was a challenge. LYSEE has become my absolute go-to for refined wardrobe staples."',
    rating: 5,
    date: "14/06/2026",
  },
  {
    id: 2,
    user: "Vikram R.",
    content: `"The craftsmanship and linen texture of their shirts is unmatched. Feels luxurious, sits perfectly, and details are extremely intentional."`,
    rating: 5,
    date: "15/06/2026",
  },
  {
    id: 3,
    user: "Meera K.",
    content: `"As an architect, I value form, function, and simple materials. The cotton tee I ordered stands out in weight, stitching, and minimalist lines."`,
    rating: 5,
    date: "16/06/2026",
  },
  {
    id: 4,
    user: "Kabir M.",
    content: `"Exceptional customer service, lightning-fast delivery via Delhivery, and beautiful aesthetic packaging. The unboxing experience is premium."`,
    rating: 5,
    date: "17/06/2026",
  },
];
