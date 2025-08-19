require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("../models/Product");
const connectToMongo = require("../utils/db");

const sampleProducts = [
  {
    name: "iPhone 15 Pro Max",
    description:
      "Latest iPhone with A17 Pro chip, titanium design, and advanced camera system. Features 6.7-inch Super Retina XDR display with ProMotion technology.",
    price: 134900,
    originalPrice: 159900,
    category: "electronics",
    brand: "Apple",
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    ],
    stock: 25,
    rating: 4.8,
    numReviews: 156,
    isActive: true,
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description:
      "Premium Android smartphone with S Pen, 200MP camera, and AI-powered features. 6.8-inch Dynamic AMOLED display.",
    price: 124999,
    originalPrice: 139999,
    category: "electronics",
    brand: "Samsung",
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500",
    ],
    stock: 18,
    rating: 4.7,
    numReviews: 89,
    isActive: true,
  },
  {
    name: "MacBook Air M2",
    description:
      "Thin and light laptop powered by Apple M2 chip. 13.6-inch Liquid Retina display, all-day battery life, and silent fanless design.",
    price: 114900,
    originalPrice: 119900,
    category: "electronics",
    brand: "Apple",
    images: [
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    ],
    stock: 12,
    rating: 4.9,
    numReviews: 234,
    isActive: true,
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    description:
      "Premium wireless noise-canceling headphones with industry-leading noise cancellation and exceptional sound quality.",
    price: 29990,
    originalPrice: 34990,
    category: "electronics",
    brand: "Sony",
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    ],
    stock: 45,
    rating: 4.6,
    numReviews: 178,
    isActive: true,
  },
  {
    name: "iPad Pro 12.9 inch",
    description:
      "Most advanced iPad with M2 chip, 12.9-inch Liquid Retina XDR display, and support for Apple Pencil and Magic Keyboard.",
    price: 112900,
    originalPrice: 119900,
    category: "electronics",
    brand: "Apple",
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500",
    ],
    stock: 20,
    rating: 4.8,
    numReviews: 92,
    isActive: true,
  },

  // Clothing
  {
    name: "Premium Cotton T-Shirt",
    description:
      "Comfortable 100% organic cotton t-shirt with modern fit. Perfect for casual wear and layering. Available in multiple colors.",
    price: 1299,
    originalPrice: 1999,
    category: "clothing",
    brand: "StyleCraft",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f37f4fc9?w=500",
    ],
    stock: 150,
    rating: 4.4,
    numReviews: 67,
    isActive: true,
  },
  {
    name: "Denim Jacket - Classic Blue",
    description:
      "Timeless denim jacket made from premium denim fabric. Classic fit with button closure and chest pockets.",
    price: 3499,
    originalPrice: 4999,
    category: "clothing",
    brand: "UrbanStyle",
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    ],
    stock: 35,
    rating: 4.5,
    numReviews: 43,
    isActive: true,
  },
  {
    name: "Running Shoes - SportMax",
    description:
      "High-performance running shoes with advanced cushioning and breathable mesh upper. Perfect for daily runs and workouts.",
    price: 5999,
    originalPrice: 7999,
    category: "clothing",
    brand: "SportMax",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
    ],
    stock: 78,
    rating: 4.3,
    numReviews: 156,
    isActive: true,
  },
  {
    name: "Formal Shirt - White",
    description:
      "Crisp white formal shirt made from premium cotton blend. Perfect for office wear and formal occasions.",
    price: 2299,
    originalPrice: 2999,
    category: "clothing",
    brand: "FormalFit",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500",
    ],
    stock: 90,
    rating: 4.2,
    numReviews: 34,
    isActive: true,
  },

  // Books
  {
    name: "The Psychology of Money",
    description:
      "Timeless lessons on wealth, greed, and happiness by Morgan Housel. A fascinating look at how psychology affects our financial decisions.",
    price: 399,
    originalPrice: 499,
    category: "books",
    brand: "Penguin Random House",
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500",
    ],
    stock: 200,
    rating: 4.7,
    numReviews: 289,
    isActive: true,
  },
  {
    name: "Atomic Habits",
    description:
      "An Easy & Proven Way to Build Good Habits & Break Bad Ones by James Clear. Transform your life with tiny changes.",
    price: 449,
    originalPrice: 599,
    category: "books",
    brand: "Random House",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500",
    ],
    stock: 180,
    rating: 4.8,
    numReviews: 567,
    isActive: true,
  },
  {
    name: "Zero to One",
    description:
      "Notes on Startups, or How to Build the Future by Peter Thiel. Essential reading for entrepreneurs and innovators.",
    price: 359,
    originalPrice: 499,
    category: "books",
    brand: "Crown Business",
    images: [
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
    ],
    stock: 95,
    rating: 4.5,
    numReviews: 123,
    isActive: true,
  },

  // Home
  {
    name: "Smart LED Bulb Set",
    description:
      "WiFi-enabled smart LED bulbs with 16 million colors. Control with smartphone app or voice commands. Energy efficient.",
    price: 2999,
    originalPrice: 3999,
    category: "home",
    brand: "SmartHome",
    images: [
      "https://images.unsplash.com/photo-1558618666-fbd51c2cd9c6?w=500",
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=500",
    ],
    stock: 65,
    rating: 4.4,
    numReviews: 78,
    isActive: true,
  },
  {
    name: "Ceramic Coffee Mug Set",
    description:
      "Set of 4 elegant ceramic coffee mugs with modern design. Microwave and dishwasher safe. Perfect for home or office.",
    price: 1599,
    originalPrice: 2299,
    category: "home",
    brand: "HomeEssentials",
    images: [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500",
    ],
    stock: 120,
    rating: 4.6,
    numReviews: 45,
    isActive: true,
  },
  {
    name: "Memory Foam Pillow",
    description:
      "Premium memory foam pillow with cooling gel layer. Provides excellent neck support and comfortable sleep.",
    price: 2499,
    originalPrice: 3499,
    category: "home",
    brand: "SleepWell",
    images: [
      "https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?w=500",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500",
    ],
    stock: 55,
    rating: 4.7,
    numReviews: 167,
    isActive: true,
  },

  // Sports
  {
    name: "Yoga Mat - Premium",
    description:
      "Non-slip premium yoga mat made from eco-friendly materials. 6mm thickness for comfort and stability.",
    price: 1999,
    originalPrice: 2999,
    category: "sports",
    brand: "YogaLife",
    images: [
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
      "https://images.unsplash.com/photo-1506629905607-c8d9b7b0b2d2?w=500",
    ],
    stock: 85,
    rating: 4.5,
    numReviews: 92,
    isActive: true,
  },
  {
    name: "Resistance Bands Set",
    description:
      "Complete set of resistance bands with different resistance levels. Includes door anchor and exercise guide.",
    price: 1299,
    originalPrice: 1999,
    category: "sports",
    brand: "FitZone",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500",
    ],
    stock: 140,
    rating: 4.3,
    numReviews: 76,
    isActive: true,
  },
  {
    name: "Protein Shaker Bottle",
    description:
      "BPA-free protein shaker bottle with mixing ball and measurement markings. Leak-proof design with 600ml capacity.",
    price: 599,
    originalPrice: 899,
    category: "sports",
    brand: "NutriShake",
    images: [
      "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=500",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
    ],
    stock: 200,
    rating: 4.2,
    numReviews: 154,
    isActive: true,
  },

  // Beauty
  {
    name: "Vitamin C Serum",
    description:
      "Anti-aging vitamin C serum with hyaluronic acid. Brightens skin, reduces fine lines, and provides antioxidant protection.",
    price: 1899,
    originalPrice: 2499,
    category: "beauty",
    brand: "GlowSkin",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
    ],
    stock: 75,
    rating: 4.6,
    numReviews: 203,
    isActive: true,
  },
  {
    name: "Moisturizing Face Cream",
    description:
      "Daily moisturizing face cream with SPF 30. Suitable for all skin types, provides 24-hour hydration and sun protection.",
    price: 999,
    originalPrice: 1499,
    category: "beauty",
    brand: "SkinCare Plus",
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
    ],
    stock: 110,
    rating: 4.4,
    numReviews: 89,
    isActive: true,
  },
  {
    name: "Makeup Brush Set",
    description:
      "Professional makeup brush set with 12 brushes for face and eye makeup. Soft synthetic bristles with wooden handles.",
    price: 2299,
    originalPrice: 3499,
    category: "beauty",
    brand: "BeautyPro",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    ],
    stock: 60,
    rating: 4.7,
    numReviews: 134,
    isActive: true,
  },

  // More Electronics
  {
    name: "Dell XPS 13 Laptop",
    description:
      "Ultra-thin laptop with 13.4-inch InfinityEdge display, Intel Core i7 processor, 16GB RAM, and 512GB SSD. Perfect for professionals.",
    price: 89999,
    originalPrice: 99999,
    category: "electronics",
    brand: "Dell",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500",
    ],
    stock: 15,
    rating: 4.6,
    numReviews: 78,
    isActive: true,
  },
  {
    name: "Samsung 55-inch 4K Smart TV",
    description:
      "Crystal UHD 4K Smart TV with HDR, built-in streaming apps, and voice control. Stunning picture quality for entertainment.",
    price: 52999,
    originalPrice: 64999,
    category: "electronics",
    brand: "Samsung",
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500",
      "https://images.unsplash.com/photo-1552975084-6e027cd345c2?w=500",
    ],
    stock: 8,
    rating: 4.5,
    numReviews: 145,
    isActive: true,
  },
  {
    name: "Canon EOS R6 Camera",
    description:
      "Full-frame mirrorless camera with 20MP sensor, 4K video recording, and in-body image stabilization. Perfect for photography enthusiasts.",
    price: 185999,
    originalPrice: 199999,
    category: "electronics",
    brand: "Canon",
    images: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500",
      "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500",
    ],
    stock: 6,
    rating: 4.8,
    numReviews: 67,
    isActive: true,
  },
  {
    name: "Gaming Mechanical Keyboard",
    description:
      "RGB backlit mechanical gaming keyboard with blue switches, anti-ghosting, and programmable keys. Enhanced gaming experience.",
    price: 8999,
    originalPrice: 12999,
    category: "electronics",
    brand: "TechGear",
    images: [
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
    ],
    stock: 42,
    rating: 4.4,
    numReviews: 156,
    isActive: true,
  },
  {
    name: "Wireless Gaming Mouse",
    description:
      "High-precision wireless gaming mouse with 16000 DPI sensor, RGB lighting, and 70-hour battery life. Perfect for competitive gaming.",
    price: 4999,
    originalPrice: 6999,
    category: "electronics",
    brand: "TechGear",
    images: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500",
    ],
    stock: 78,
    rating: 4.3,
    numReviews: 89,
    isActive: true,
  },
  {
    name: "Bluetooth Speaker - Portable",
    description:
      "Waterproof portable Bluetooth speaker with 360-degree sound, 12-hour battery life, and bass boost technology.",
    price: 3499,
    originalPrice: 4999,
    category: "electronics",
    brand: "SoundWave",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500",
    ],
    stock: 95,
    rating: 4.2,
    numReviews: 203,
    isActive: true,
  },

  // More Clothing
  {
    name: "Women's Floral Dress",
    description:
      "Elegant floral print dress made from soft cotton blend. Perfect for casual outings and summer events. Available in multiple sizes.",
    price: 2799,
    originalPrice: 3999,
    category: "clothing",
    brand: "FloralStyle",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500",
    ],
    stock: 65,
    rating: 4.6,
    numReviews: 112,
    isActive: true,
  },
  {
    name: "Men's Leather Wallet",
    description:
      "Genuine leather wallet with RFID blocking technology. Multiple card slots, cash compartment, and slim design.",
    price: 1899,
    originalPrice: 2799,
    category: "clothing",
    brand: "LeatherCraft",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
    ],
    stock: 120,
    rating: 4.5,
    numReviews: 78,
    isActive: true,
  },
  {
    name: "Winter Hoodie - Unisex",
    description:
      "Comfortable fleece-lined hoodie perfect for winter. Soft cotton blend material with kangaroo pocket and adjustable hood.",
    price: 2499,
    originalPrice: 3499,
    category: "clothing",
    brand: "WinterWear",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500",
    ],
    stock: 85,
    rating: 4.4,
    numReviews: 134,
    isActive: true,
  },
  {
    name: "Casual Sneakers - White",
    description:
      "Classic white sneakers with comfortable cushioning and durable rubber sole. Perfect for everyday wear and light activities.",
    price: 3999,
    originalPrice: 5499,
    category: "clothing",
    brand: "ComfortStep",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500",
    ],
    stock: 110,
    rating: 4.3,
    numReviews: 189,
    isActive: true,
  },
  {
    name: "Summer Shorts - Khaki",
    description:
      "Lightweight cotton shorts perfect for summer. Comfortable fit with multiple pockets and adjustable waistband.",
    price: 1599,
    originalPrice: 2299,
    category: "clothing",
    brand: "SummerStyle",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500",
    ],
    stock: 145,
    rating: 4.2,
    numReviews: 67,
    isActive: true,
  },

  // More Books
  {
    name: "The 7 Habits of Highly Effective People",
    description:
      "Stephen Covey's timeless classic on personal development and leadership. Learn the principles that can transform your life.",
    price: 549,
    originalPrice: 699,
    category: "books",
    brand: "Simon & Schuster",
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500",
    ],
    stock: 150,
    rating: 4.6,
    numReviews: 345,
    isActive: true,
  },
  {
    name: "Rich Dad Poor Dad",
    description:
      "Robert Kiyosaki's bestselling book about financial literacy and building wealth. Essential reading for financial education.",
    price: 399,
    originalPrice: 599,
    category: "books",
    brand: "Plata Publishing",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500",
    ],
    stock: 200,
    rating: 4.5,
    numReviews: 456,
    isActive: true,
  },
  {
    name: "Think and Grow Rich",
    description:
      "Napoleon Hill's classic guide to success and wealth building. Discover the principles used by the world's most successful people.",
    price: 299,
    originalPrice: 449,
    category: "books",
    brand: "Tarcher Perigee",
    images: [
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
    ],
    stock: 180,
    rating: 4.4,
    numReviews: 278,
    isActive: true,
  },
  {
    name: "Sapiens: A Brief History of Humankind",
    description:
      "Yuval Noah Harari's fascinating exploration of human history and our species' journey from ancient times to the modern era.",
    price: 649,
    originalPrice: 799,
    category: "books",
    brand: "Harper",
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500",
    ],
    stock: 95,
    rating: 4.7,
    numReviews: 234,
    isActive: true,
  },

  // More Home Products
  {
    name: "Air Purifier - HEPA Filter",
    description:
      "Advanced air purifier with True HEPA filter, removes 99.97% of allergens, dust, and pollutants. Quiet operation and smart controls.",
    price: 14999,
    originalPrice: 19999,
    category: "home",
    brand: "CleanAir",
    images: [
      "https://images.unsplash.com/photo-1558618666-fbd51c2cd9c6?w=500",
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=500",
    ],
    stock: 25,
    rating: 4.6,
    numReviews: 156,
    isActive: true,
  },
  {
    name: "Electric Kettle - Stainless Steel",
    description:
      "1.7L stainless steel electric kettle with automatic shut-off, boil-dry protection, and fast heating. Perfect for tea and coffee.",
    price: 2299,
    originalPrice: 2999,
    category: "home",
    brand: "KitchenPro",
    images: [
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500",
    ],
    stock: 75,
    rating: 4.3,
    numReviews: 89,
    isActive: true,
  },
  {
    name: "Table Lamp - LED Desk Light",
    description:
      "Adjustable LED desk lamp with touch control, multiple brightness levels, and USB charging port. Eye-friendly lighting.",
    price: 3499,
    originalPrice: 4999,
    category: "home",
    brand: "LightUp",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
      "https://images.unsplash.com/photo-1558618666-fbd51c2cd9c6?w=500",
    ],
    stock: 60,
    rating: 4.5,
    numReviews: 123,
    isActive: true,
  },
  {
    name: "Kitchen Scale - Digital",
    description:
      "Precision digital kitchen scale with stainless steel platform. Measures up to 5kg with 1g accuracy. Perfect for cooking and baking.",
    price: 1899,
    originalPrice: 2599,
    category: "home",
    brand: "KitchenPro",
    images: [
      "https://images.unsplash.com/photo-1556909114-c49fb4d0f8d4?w=500",
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500",
    ],
    stock: 85,
    rating: 4.4,
    numReviews: 67,
    isActive: true,
  },
  {
    name: "Storage Baskets Set",
    description:
      "Set of 3 woven storage baskets in different sizes. Perfect for organizing clothes, toys, or household items. Stylish and functional.",
    price: 2799,
    originalPrice: 3999,
    category: "home",
    brand: "OrganizeIt",
    images: [
      "https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?w=500",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500",
    ],
    stock: 90,
    rating: 4.2,
    numReviews: 45,
    isActive: true,
  },

  // More Sports Products
  {
    name: "Adjustable Dumbbells Set",
    description:
      "Space-saving adjustable dumbbells that replace multiple weights. Quick weight adjustment from 5-24kg per dumbbell.",
    price: 12999,
    originalPrice: 16999,
    category: "sports",
    brand: "FitStrong",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500",
    ],
    stock: 20,
    rating: 4.7,
    numReviews: 178,
    isActive: true,
  },
  {
    name: "Foam Roller - Muscle Recovery",
    description:
      "High-density foam roller for muscle recovery and myofascial release. Helps reduce muscle tension and improve flexibility.",
    price: 1599,
    originalPrice: 2299,
    category: "sports",
    brand: "RecoverPro",
    images: [
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
      "https://images.unsplash.com/photo-1506629905607-c8d9b7b0b2d2?w=500",
    ],
    stock: 65,
    rating: 4.5,
    numReviews: 134,
    isActive: true,
  },
  {
    name: "Basketball - Official Size",
    description:
      "Official size basketball with superior grip and bounce. Suitable for indoor and outdoor play. Durable rubber construction.",
    price: 1299,
    originalPrice: 1799,
    category: "sports",
    brand: "SportsBall",
    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
    ],
    stock: 100,
    rating: 4.3,
    numReviews: 89,
    isActive: true,
  },
  {
    name: "Gym Gloves - Workout",
    description:
      "Breathable workout gloves with wrist support and palm padding. Prevents calluses and improves grip during weight training.",
    price: 899,
    originalPrice: 1299,
    category: "sports",
    brand: "FitGrip",
    images: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
    ],
    stock: 150,
    rating: 4.2,
    numReviews: 156,
    isActive: true,
  },

  // More Beauty Products
  {
    name: "Skincare Gift Set",
    description:
      "Complete skincare routine gift set including cleanser, toner, serum, and moisturizer. Perfect for all skin types.",
    price: 3999,
    originalPrice: 5999,
    category: "beauty",
    brand: "SkinLux",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
    ],
    stock: 45,
    rating: 4.6,
    numReviews: 198,
    isActive: true,
  },
  {
    name: "Hair Straightener - Ceramic",
    description:
      "Professional ceramic hair straightener with temperature control and ionic technology. Reduces frizz and adds shine.",
    price: 2799,
    originalPrice: 3999,
    category: "beauty",
    brand: "StyleTech",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    ],
    stock: 35,
    rating: 4.4,
    numReviews: 87,
    isActive: true,
  },
  {
    name: "Perfume - Floral Essence",
    description:
      "Long-lasting floral perfume with notes of jasmine, rose, and vanilla. Elegant fragrance for everyday wear.",
    price: 2499,
    originalPrice: 3499,
    category: "beauty",
    brand: "FragranceLux",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
    ],
    stock: 70,
    rating: 4.5,
    numReviews: 123,
    isActive: true,
  },
  {
    name: "Nail Care Kit",
    description:
      "Complete nail care kit with nail files, cuticle pusher, nail clippers, and strengthening treatment. Professional salon quality.",
    price: 1299,
    originalPrice: 1899,
    category: "beauty",
    brand: "NailPro",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    ],
    stock: 80,
    rating: 4.3,
    numReviews: 76,
    isActive: true,
  },
];

const seedProducts = async () => {
  try {
    console.log("🌱 Starting product seeding...");

    // Connect to MongoDB
    await connectToMongo();

    // Clear existing products (optional - remove this line if you want to keep existing products)
    await Product.deleteMany({});
    console.log("🗑️  Cleared existing products");

    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully inserted ${insertedProducts.length} products`);

    // Display summary
    console.log("\n📊 Products Summary:");
    const categories = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);

    categories.forEach((cat) => {
      console.log(`   ${cat._id}: ${cat.count} products`);
    });

    console.log("\n🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding products:", error);
  } finally {
    // Close database connection
    mongoose.connection.close();
    console.log("🔐 Database connection closed");
  }
};

// Run the seeder if this file is executed directly
if (require.main === module) {
  seedProducts();
}

module.exports = { seedProducts, sampleProducts };
