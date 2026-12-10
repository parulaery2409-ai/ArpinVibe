/* ==========================================================================
   ARPIN VIBE - State Engine & Interactive Carousel + Attractive Price Filtering
   ========================================================================== */

// 1. Dataset
const INITIAL_PRODUCTS = [
  {
    id: 301,
    title: "Embroidered Birds Navy Resort Shirt",
    department: "MEN",
    category: "Shirts",
    subcategory: "Embroidered",
    fit: "Relaxed Fit",
    price: 1899,
    originalPrice: 2499,
    rating: 4.9,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
    badge: "Men Bestseller",
    stock: 20,
    description: "Crafted from 100% breathable cotton-linen blend featuring hand-stitched bird motifs across the chest panel."
  },
  {
    id: 302,
    title: "Mediterranean Architecture Sky Printed Shirt",
    department: "MEN",
    category: "Shirts",
    subcategory: "Printed",
    fit: "Regular Fit",
    price: 1699,
    originalPrice: 2299,
    rating: 4.8,
    reviewsCount: 175,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=80",
    badge: "Men Trending",
    stock: 18,
    description: "Lightweight Cuban collar printed shirt with coastal Italian architectural graphics in powder blue."
  },
  {
    id: 303,
    title: "Rust Terracotta Cotton Linen Button Up",
    department: "MEN",
    category: "Shirts",
    subcategory: "Cotton Linen",
    fit: "Regular Fit",
    price: 1449,
    originalPrice: 1999,
    rating: 4.7,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80",
    badge: "Under ₹1500",
    stock: 25,
    description: "Earthy terracotta cotton-linen shirt with roll-up sleeves and coconut shell buttons."
  },
  {
    id: 304,
    title: "Shadow Check Plaid Oversized Flannel Shirt",
    department: "MEN",
    category: "Shirts",
    subcategory: "Oversized",
    fit: "Oversized Fit",
    price: 1999,
    originalPrice: 2699,
    rating: 4.9,
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    badge: "Hot Deal",
    stock: 15,
    description: "Heavyweight brushed cotton check flannel designed with drop-shoulders and dual flap chest pockets."
  },
  {
    id: 310,
    title: "Women's Vintage Floral Linen Co-ord Shirt",
    department: "WOMEN",
    category: "Shirts",
    subcategory: "Cotton Linen",
    fit: "Relaxed Fit",
    price: 1899,
    originalPrice: 2599,
    rating: 4.9,
    reviewsCount: 188,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    badge: "Women Bestseller",
    stock: 14,
    description: "Soft pastel floral printed resort shirt crafted in pure linen blend for effortless summer styling."
  },
  {
    id: 311,
    title: "Women's Pastel Oversized Graphic Drop-Shoulder Tee",
    department: "WOMEN",
    category: "Shirts",
    subcategory: "Oversized",
    fit: "Oversized Fit",
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviewsCount: 230,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
    badge: "Under ₹1500",
    stock: 22,
    description: "Heavy 240GSM organic cotton oversized tee with minimalist typography back print."
  },
  {
    id: 312,
    title: "Women's Botanical Embroidered Crop Linen Shirt",
    department: "WOMEN",
    category: "Shirts",
    subcategory: "Embroidered",
    fit: "Cropped Fit",
    price: 1699,
    originalPrice: 2299,
    rating: 4.9,
    reviewsCount: 164,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80",
    badge: "New Arrival",
    stock: 18,
    description: "Cropped casual linen shirt featuring intricate wildflower thread embroidery."
  },
  {
    id: 313,
    title: "Women's Classic Denim Oversized Jacket",
    department: "WOMEN",
    category: "Outerwear",
    subcategory: "Oversized",
    fit: "Oversized Fit",
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviewsCount: 195,
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80",
    badge: "Must Have",
    stock: 12,
    description: "Vintage wash heavyweight cotton denim jacket with relaxed slouchy fit."
  },
  {
    id: 320,
    title: "Pro Streetwave Chunky Retro High-Top Sneakers",
    department: "SNEAKERS",
    category: "Sneakers",
    subcategory: "High Top",
    fit: "Sneakers",
    price: 3499,
    originalPrice: 4999,
    rating: 4.9,
    reviewsCount: 340,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    badge: "Sneaker Hero",
    stock: 10,
    description: "Aggressive chunky rubber outsole with padded ankle support and breathable mesh overlays."
  },
  {
    id: 321,
    title: "Retro Platform Canvas Low-Top Sneakers",
    department: "SNEAKERS",
    category: "Sneakers",
    subcategory: "Low Top",
    fit: "Sneakers",
    price: 2299,
    originalPrice: 3199,
    rating: 4.8,
    reviewsCount: 215,
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=80",
    badge: "Trending Kicks",
    stock: 16,
    description: "Classic vulcanized canvas sneakers featuring elevated platform sole and memory foam insoles."
  },
  {
    id: 322,
    title: "Urban Cushion Athletic Runner Sneakers",
    department: "SNEAKERS",
    category: "Sneakers",
    subcategory: "Running",
    fit: "Sneakers",
    price: 2999,
    originalPrice: 3999,
    rating: 4.7,
    reviewsCount: 180,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
    badge: "New Release",
    stock: 14,
    description: "Lightweight knit upper paired with high-rebound cushioning for urban walking & running."
  },
  {
    id: 323,
    title: "Heritage White Leather Minimalist Court Sneakers",
    department: "SNEAKERS",
    category: "Sneakers",
    subcategory: "Court",
    fit: "Sneakers",
    price: 3699,
    originalPrice: 4999,
    rating: 4.9,
    reviewsCount: 290,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
    badge: "Above ₹3500",
    stock: 11,
    description: "Clean premium full-grain white leather sneakers with subtle perforation detail."
  },
  {
    id: 330,
    title: "Everyday Comfort Walking Sneakers",
    department: "FOOTWEAR",
    category: "Footwear",
    subcategory: "Walking Shoes",
    fit: "Comfort Fit",
    price: 2199,
    originalPrice: 2999,
    rating: 4.7,
    reviewsCount: 156,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=75",
    badge: "Footwear Pick",
    stock: 20,
    description: "Cushioned everyday walking shoes with a breathable mesh upper and flexible outsole."
  },
  {
    id: 331,
    title: "Noise-Cancelling Wireless Headphones",
    department: "ELECTRONICS",
    category: "Audio",
    subcategory: "Headphones",
    fit: "Over Ear",
    price: 3299,
    originalPrice: 4999,
    rating: 4.8,
    reviewsCount: 402,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=75",
    badge: "Top Rated",
    stock: 18,
    description: "Wireless over-ear headphones with active noise cancellation and up to thirty hours of battery life."
  },
  {
    id: 332,
    title: "Smart Fitness Band with AMOLED Display",
    department: "ELECTRONICS",
    category: "Wearables",
    subcategory: "Smart Devices",
    fit: "Adjustable",
    price: 1499,
    originalPrice: 2199,
    rating: 4.6,
    reviewsCount: 281,
    image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a2d?w=600&q=75",
    badge: "Best Value",
    stock: 30,
    description: "Slim activity tracker with heart-rate monitoring, sleep tracking, and water resistance."
  },
  {
    id: 333,
    title: "Organic Pantry Staples Gift Box",
    department: "GROCERY",
    category: "Food Cupboard",
    subcategory: "Staples",
    fit: "Family Pack",
    price: 899,
    originalPrice: 1199,
    rating: 4.8,
    reviewsCount: 96,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=75",
    badge: "Fresh Choice",
    stock: 40,
    description: "A useful pantry bundle of organic grains, pulses, spices, and cooking essentials."
  },
  {
    id: 334,
    title: "Premium Arabica Coffee Beans",
    department: "GROCERY",
    category: "Beverages",
    subcategory: "Coffee",
    fit: "250g Pack",
    price: 549,
    originalPrice: 699,
    rating: 4.9,
    reviewsCount: 188,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=75",
    badge: "Bestseller",
    stock: 60,
    description: "Small-batch roasted Arabica coffee beans with a smooth caramel finish."
  },
  {
    id: 335,
    title: "Minimal Hardcover Daily Planner",
    department: "STATIONERY",
    category: "Paper Products",
    subcategory: "Notebooks",
    fit: "A5",
    price: 399,
    originalPrice: 599,
    rating: 4.8,
    reviewsCount: 124,
    image: "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=600&q=75",
    badge: "New Arrival",
    stock: 45,
    description: "Undated A5 planner with thick fountain-pen friendly paper and practical weekly layouts."
  },
  {
    id: 336,
    title: "Studio Gel Pen and Marker Set",
    department: "STATIONERY",
    category: "Writing",
    subcategory: "Art Supplies",
    fit: "24 Pieces",
    price: 649,
    originalPrice: 899,
    rating: 4.7,
    reviewsCount: 87,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=75",
    badge: "Under ₹700",
    stock: 35,
    description: "Smooth-writing gel pens and vibrant markers for notes, journals, and creative projects."
  },
  {
    id: 337,
    title: "Soft Cotton Cushion Cover Set",
    department: "HOME",
    category: "Home Decor",
    subcategory: "Furnishings",
    fit: "Set of 2",
    price: 799,
    originalPrice: 1199,
    rating: 4.6,
    reviewsCount: 74,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=75",
    badge: "Home Edit",
    stock: 25,
    description: "Textured cotton cushion covers that add a warm, modern finish to any room."
  },
  {
    id: 338,
    title: "Daily Care Hydrating Face Wash",
    department: "BEAUTY",
    category: "Skin Care",
    subcategory: "Face Care",
    fit: "150ml",
    price: 499,
    originalPrice: 699,
    rating: 4.7,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=75",
    badge: "Daily Essential",
    stock: 32,
    description: "Gentle, hydrating cleanser formulated for a fresh and comfortable daily routine."
  },
  {
    id: 339,
    title: "Build and Create STEM Blocks",
    department: "TOYS",
    category: "Learning Toys",
    subcategory: "Building Sets",
    fit: "Ages 6+",
    price: 999,
    originalPrice: 1499,
    rating: 4.8,
    reviewsCount: 119,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=75",
    badge: "Learning Pick",
    stock: 21,
    description: "Open-ended construction blocks designed to make STEM learning hands-on and fun."
  },
  {
    id: 340,
    title: "Lightweight Training Yoga Mat",
    department: "SPORTS",
    category: "Fitness",
    subcategory: "Yoga",
    fit: "6mm",
    price: 899,
    originalPrice: 1299,
    rating: 4.7,
    reviewsCount: 138,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=75",
    badge: "Fitness Essential",
    stock: 28,
    description: "Non-slip, easy-to-carry training mat with supportive cushioning for home workouts."
  }
];

const EXTRA_PRODUCT_SETS = {
  MEN: [
    ["Classic Oxford Cotton Shirt", "Cotton Linen", 1399, "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab"],
    ["Relaxed Black Essential Tee", "Oversized", 899, "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"],
    ["Indigo Utility Overshirt", "Outerwear", 2299, "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3"],
    ["Stone Chino Trousers", "Trousers", 1799, "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"],
    ["Everyday Polo Shirt", "Polos", 1199, "https://images.unsplash.com/photo-1586363104868-287b7f4b9f2a"],
    ["Lightweight Hooded Jacket", "Jackets", 2699, "https://images.unsplash.com/photo-1551028719-00167b16eac5"]
  ],
  WOMEN: [
    ["Satin Evening Blouse", "Blouses", 1599, "https://images.unsplash.com/photo-1564257577054-5e5f7f3a5f32"],
    ["Relaxed Ribbed Knit Top", "Knitwear", 1199, "https://images.unsplash.com/photo-1485968579580-b6d095142e6e"],
    ["Floral Midi Summer Dress", "Dresses", 2199, "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1"],
    ["High-Rise Straight Jeans", "Denim", 1999, "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"],
    ["Tailored Everyday Blazer", "Outerwear", 2899, "https://images.unsplash.com/photo-1591369822096-ffd140ec948f"],
    ["Soft Lounge Co-ord Set", "Lounge Wear", 1799, "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"]
  ],
  SNEAKERS: [
    ["White Everyday Court Sneakers", "Court", 2499, "https://images.unsplash.com/photo-1560769629-975ec94e6a86"],
    ["Black Mesh Running Sneakers", "Running", 2799, "https://images.unsplash.com/photo-1552346154-21d32810aba3"],
    ["Retro Suede Gum Sole Sneakers", "Low Top", 3199, "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"],
    ["Canvas Skate Sneakers", "Canvas", 1899, "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"],
    ["Cloud Cushion Slip-On Sneakers", "Slip On", 2399, "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3"],
    ["Premium Suede High-Tops", "High Top", 3999, "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"]
  ],
  FOOTWEAR: [
    ["Classic Leather Loafers", "Formal Shoes", 2499, "https://images.unsplash.com/photo-1614252369475-531eba835eb1"],
    ["Everyday Comfort Sandals", "Sandals", 999, "https://images.unsplash.com/photo-1603487742131-4160ec999306"],
    ["Women's Block Heel Sandals", "Heels", 1899, "https://images.unsplash.com/photo-1543163521-1bf539c55dd2"],
    ["Cushioned Sports Walking Shoes", "Walking Shoes", 2299, "https://images.unsplash.com/photo-1539185441755-769473a23570"],
    ["Rainproof Travel Boots", "Boots", 2999, "https://images.unsplash.com/photo-1542840843-3349799dee7a"],
    ["Minimal Flat Mules", "Mules", 1399, "https://images.unsplash.com/photo-1603487742131-4160ec999306"],
    ["Kids Velcro School Shoes", "Kids Shoes", 799, "https://images.unsplash.com/photo-1514989940723-e8e51635b782"],
    ["Lightweight Running Trainers", "Running Shoes", 2599, "https://images.unsplash.com/photo-1552674605-db6ffd4facb5"],
    ["Soft Leather Everyday Boots", "Boots", 2799, "https://images.unsplash.com/photo-1520639888713-7851133b1ed0"]
  ],
  ELECTRONICS: [
    ["Compact Bluetooth Speaker", "Speakers", 1799, "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1"],
    ["Fast Charge Power Bank", "Mobile Accessories", 1299, "https://images.unsplash.com/photo-1609592424853-9a3c2d7a8f3a"],
    ["Mechanical Wireless Keyboard", "Computer Accessories", 2499, "https://images.unsplash.com/photo-1587829741301-dc798b83add3"],
    ["Ergonomic Wireless Mouse", "Computer Accessories", 899, "https://images.unsplash.com/photo-1527814050087-3793815479db"],
    ["Smart LED Desk Lamp", "Smart Home", 1599, "https://images.unsplash.com/photo-1507473885765-e6ed057f782c"],
    ["4K Streaming Media Stick", "Smart Home", 2999, "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1"],
    ["Portable Fitness Smartwatch", "Smart Devices", 2699, "https://images.unsplash.com/photo-1523275335684-37898b6baf30"],
    ["USB-C Multiport Hub", "Computer Accessories", 1199, "https://images.unsplash.com/photo-1625842268584-8f3296236761"]
  ],
  GROCERY: [
    ["Cold-Pressed Sunflower Oil", "Cooking Essentials", 699, "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5"],
    ["Whole Wheat Pasta Pack", "Staples", 249, "https://images.unsplash.com/photo-1551462147-ff29053bfc14"],
    ["Natural Raw Honey Jar", "Spreads", 449, "https://images.unsplash.com/photo-1587049352846-4a222e784d38"],
    ["Crunchy Almond Snack Pack", "Snacks", 599, "https://images.unsplash.com/photo-1508747703725-719777637510"],
    ["Green Tea Wellness Collection", "Beverages", 399, "https://images.unsplash.com/photo-1556679343-c7306c1976bc"],
    ["Farm Fresh Breakfast Oats", "Breakfast", 299, "https://images.unsplash.com/photo-1517093728432-a0440f8d45af"],
    ["Dark Chocolate Baking Bar", "Baking", 199, "https://images.unsplash.com/photo-1548907040-4d42a42a33c7"],
    ["Himalayan Pink Salt Grinder", "Spices", 179, "https://images.unsplash.com/photo-1596040033229-a9821ebd058d"]
  ],
  STATIONERY: [
    ["Hardcover Dotted Journal", "Notebooks", 499, "https://images.unsplash.com/photo-1517842645767-c639042777db"],
    ["Pastel Highlighter Collection", "Writing", 299, "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd"],
    ["Desk Calendar and Memo Pad", "Desk Supplies", 349, "https://images.unsplash.com/photo-1506784983877-45594efa4cbe"],
    ["Watercolour Artist Paper Pad", "Art Supplies", 549, "https://images.unsplash.com/photo-1513364776144-60967b0f800f"],
    ["Premium Metal Ruler Set", "Desk Supplies", 199, "https://images.unsplash.com/photo-1509228468518-180dd4864904"],
    ["Reusable Sticky Notes Kit", "Desk Supplies", 249, "https://images.unsplash.com/photo-1517842645767-c639042777db"],
    ["Calligraphy Starter Pen Set", "Art Supplies", 699, "https://images.unsplash.com/photo-1455390582262-044cdead277a"],
    ["Canvas Pencil Case", "Accessories", 299, "https://images.unsplash.com/photo-1564473185935-8a3b9b6f9f2e"]
  ],
  HOME: [
    ["Handwoven Cotton Throw", "Furnishings", 1299, "https://images.unsplash.com/photo-1555041469-a586c61ea9bc"],
    ["Ceramic Dinner Plate Set", "Kitchen", 1499, "https://images.unsplash.com/photo-1603199506016-b9a594b593c0"],
    ["Glass Storage Jar Set", "Kitchen", 899, "https://images.unsplash.com/photo-1583947215259-38e31be8751f"],
    ["Scented Soy Candle Trio", "Decor", 699, "https://images.unsplash.com/photo-1603006905003-be475563bc59"],
    ["Minimal Wall Clock", "Decor", 999, "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c"],
    ["Bamboo Serving Board", "Kitchen", 799, "https://images.unsplash.com/photo-1547592180-85f173990554"],
    ["Indoor Green Planter", "Garden", 599, "https://images.unsplash.com/photo-1485955900006-10f4d324d411"],
    ["Plush Bath Towel Set", "Bath", 1099, "https://images.unsplash.com/photo-1584622650111-993a426fbf0a"],
    ["Foldable Laundry Basket", "Storage", 649, "https://images.unsplash.com/photo-1610557892470-a0a8d1b9e0ad"]
  ],
  BEAUTY: [
    ["Vitamin C Face Serum", "Face Care", 799, "https://images.unsplash.com/photo-1620916566398-39f1143ab7be"],
    ["Nourishing Hair Care Duo", "Hair Care", 899, "https://images.unsplash.com/photo-1522338242992-e1a54906a8da"],
    ["Matte Everyday Lip Color", "Makeup", 599, "https://images.unsplash.com/photo-1586495777744-4413f21062fa"],
    ["Gentle Body Lotion", "Body Care", 449, "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"],
    ["Fresh Citrus Eau de Parfum", "Fragrance", 1299, "https://images.unsplash.com/photo-1541643600914-78b084683601"],
    ["Hydrating Sheet Mask Pack", "Face Care", 399, "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881"],
    ["Daily Grooming Travel Kit", "Grooming", 999, "https://images.unsplash.com/photo-1621607512214-68297480165e"],
    ["Soft Blend Makeup Brush Set", "Makeup Tools", 749, "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"],
    ["Aloe Vera Bath Essentials", "Body Care", 649, "https://images.unsplash.com/photo-1556228578-8c89e6adf883"]
  ],
  TOYS: [
    ["Creative Magnetic Tile Set", "Building Sets", 1299, "https://images.unsplash.com/photo-1594784058712-8e6c6c5a5a6d"],
    ["Wooden Puzzle Adventure", "Puzzles", 599, "https://images.unsplash.com/photo-1606503153255-59d7b4c7f6e1"],
    ["Soft Plush Cuddle Bear", "Plush Toys", 699, "https://images.unsplash.com/photo-1559454403-b8fb88521f11"],
    ["Remote Control Race Car", "Remote Control", 1599, "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65"],
    ["Kids Colour and Craft Box", "Art Supplies", 799, "https://images.unsplash.com/photo-1596464716127-f2a82984de30"],
    ["Family Strategy Board Game", "Board Games", 999, "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09"],
    ["Mini Kitchen Pretend Play Set", "Pretend Play", 1099, "https://images.unsplash.com/photo-1599623560574-39d485900c95"],
    ["Dinosaur Discovery Kit", "Learning Toys", 899, "https://images.unsplash.com/photo-1607453998774-d533f65dac99"],
    ["Outdoor Flying Disc Set", "Outdoor Toys", 449, "https://images.unsplash.com/photo-1535131749006-b7f58c99034b"]
  ],
  SPORTS: [
    ["Adjustable Dumbbell Pair", "Strength Training", 1899, "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"],
    ["Breathable Training T-Shirt", "Activewear", 699, "https://images.unsplash.com/photo-1517836357463-d25dfeac3438"],
    ["Insulated Sports Water Bottle", "Accessories", 499, "https://images.unsplash.com/photo-1602143407151-7111542de6e8"],
    ["Professional Badminton Racket", "Racquet Sports", 1499, "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea"],
    ["Match Training Football", "Team Sports", 899, "https://images.unsplash.com/photo-1579952363873-27f3bade9f55"],
    ["Resistance Band Fitness Set", "Fitness", 599, "https://images.unsplash.com/photo-1598289431512-b97b0917affc"],
    ["Trail Running Cap", "Accessories", 399, "https://images.unsplash.com/photo-1521369909029-2afed882baee"],
    ["Compact Foam Roller", "Recovery", 799, "https://images.unsplash.com/photo-1600881333168-2ef49b341f30"],
    ["Lightweight Cycling Gloves", "Cycling", 549, "https://images.unsplash.com/photo-1541625602330-2277a4c46182"]
  ]
};

let nextSupplementalId = 400;
Object.entries(EXTRA_PRODUCT_SETS).forEach(([department, products]) => {
  products.forEach(([title, subcategory, price, image]) => {
    INITIAL_PRODUCTS.push({
      id: nextSupplementalId++, title, department, category: subcategory,
      subcategory, fit: "Standard Fit", price, originalPrice: Math.round(price * 1.35),
      rating: 4.6, reviewsCount: 80, image: `${image}?w=600&q=75`, badge: "Popular Pick",
      stock: 20, description: `A carefully selected ${title.toLowerCase()} for your everyday needs.`
    });
  });
});

// 2. State Engine
class AppState {
  constructor() {
    this.initProducts();
    this.cart = JSON.parse(localStorage.getItem('arpin_cart')) || [];
    this.wishlist = JSON.parse(localStorage.getItem('arpin_wishlist')) || [];
    this.currentUser = JSON.parse(localStorage.getItem('arpin_user')) || null;
    this.orders = JSON.parse(localStorage.getItem('arpin_orders')) || [];
  }

  initProducts() {
    const storedProducts = JSON.parse(localStorage.getItem('arpin_products') || 'null');
    const products = Array.isArray(storedProducts) && storedProducts.length ? storedProducts : INITIAL_PRODUCTS;
    this.products = [...new Map(products.map(product => [product.id, product])).values()];
    localStorage.setItem('arpin_products', JSON.stringify(this.products));
  }

  saveCart() {
    localStorage.setItem('arpin_cart', JSON.stringify(this.cart));
    updateBadgeCounts();
  }

  saveWishlist() {
    localStorage.setItem('arpin_wishlist', JSON.stringify(this.wishlist));
    updateBadgeCounts();
  }

  saveOrders() {
    localStorage.setItem('arpin_orders', JSON.stringify(this.orders));
  }
}

const state = new AppState();

const CATEGORY_API_ENDPOINTS = {
  MEN: 'mens-shirts',
  WOMEN: 'womens-dresses',
  SNEAKERS: 'mens-shoes',
  FOOTWEAR: 'womens-shoes',
  ELECTRONICS: 'smartphones',
  GROCERY: 'groceries',
  STATIONERY: 'laptops',
  HOME: 'home-decoration',
  BEAUTY: 'skin-care',
  TOYS: 'sports-accessories',
  SPORTS: 'sports-accessories'
};

async function loadCategoryAPIProducts() {
  if (!window.fetch) return;

  const apiProducts = await Promise.all(Object.entries(CATEGORY_API_ENDPOINTS).map(async ([department, category]) => {
    try {
      const response = await fetch(`https://dummyjson.com/products/category/${category}?limit=20`);
      if (!response.ok) return [];
      const payload = await response.json();
      return (payload.products || []).map(product => ({
        id: 1000 + product.id,
        title: product.title,
        department,
        category: category.replaceAll('-', ' '),
        subcategory: category.replaceAll('-', ' '),
        fit: 'Standard Fit',
        price: Math.round(product.price * 85),
        originalPrice: Math.round(product.price * 100),
        rating: product.rating || 4.5,
        reviewsCount: 100,
        image: product.thumbnail || product.images?.[0],
        badge: 'API Pick',
        stock: product.stock || 10,
        description: product.description || `Popular ${department.toLowerCase()} product.`
      }));
    } catch (error) {
      return [];
    }
  }));

  const remoteProducts = apiProducts.flat();
  if (remoteProducts.length) {
    const productsById = new Map(state.products.map(product => [product.id, product]));
    remoteProducts.forEach(product => productsById.set(product.id, product));
    state.products = [...productsById.values()];
    localStorage.setItem('arpin_products', JSON.stringify(state.products));
    document.dispatchEvent(new CustomEvent('arpin:products-loaded'));
  }
}

function initAuthPage() {
  const loginForm = document.getElementById('form-login');
  const registerForm = document.getElementById('form-register');
  const loginTab = document.getElementById('tab-login');
  const registerTab = document.getElementById('tab-register');
  if (!loginForm || !registerForm) return;

  const isAdminMode = new URLSearchParams(window.location.search).get('mode') === 'admin';
  const adminHint = document.getElementById('admin-login-hint');
  if (adminHint && isAdminMode) adminHint.hidden = false;

  const defaultUsers = JSON.parse(localStorage.getItem('arpin_users') || '[]');
  if (!defaultUsers.some(user => user.role === 'admin')) {
    defaultUsers.push({ name: 'Arpin Admin', email: 'admin@arpinvibe.com', password: 'admin123', role: 'admin' });
    localStorage.setItem('arpin_users', JSON.stringify(defaultUsers));
  }

  const toggleForms = (showRegister) => {
    registerForm.style.display = showRegister ? 'block' : 'none';
    loginForm.style.display = showRegister ? 'none' : 'block';
    registerTab.classList.toggle('active', showRegister);
    loginTab.classList.toggle('active', !showRegister);
  };

  loginTab?.addEventListener('click', () => toggleForms(false));
  registerTab?.addEventListener('click', () => toggleForms(true));

  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const [nameInput, emailInput, passwordInput] = registerForm.querySelectorAll('input');
    const users = JSON.parse(localStorage.getItem('arpin_users') || '[]');
    if (users.some(user => user.email === emailInput.value.trim().toLowerCase())) {
      showToast('An account already exists for this email.', 'info');
      return;
    }
    users.push({ name: nameInput.value.trim(), email: emailInput.value.trim().toLowerCase(), password: passwordInput.value });
    localStorage.setItem('arpin_users', JSON.stringify(users));
    localStorage.setItem('arpin_user', JSON.stringify({ name: nameInput.value.trim(), email: emailInput.value.trim().toLowerCase() }));
    showToast('Membership created successfully!', 'success');
    setTimeout(() => window.location.href = 'index.html', 700);
  });

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const [emailInput, passwordInput] = loginForm.querySelectorAll('input');
    const users = JSON.parse(localStorage.getItem('arpin_users') || '[]');
    const user = users.find(item => item.email === emailInput.value.trim().toLowerCase() && item.password === passwordInput.value);
    if (!user) {
      showToast('Email or password is incorrect.', 'info');
      return;
    }
    localStorage.setItem('arpin_user', JSON.stringify({ name: user.name, email: user.email, role: user.role || 'customer' }));
    showToast(`Welcome back, ${user.name}!`, 'success');
    setTimeout(() => window.location.href = user.role === 'admin' ? 'admin.html' : 'index.html', 700);
  });
}

function requireAdmin() {
  const user = JSON.parse(localStorage.getItem('arpin_user') || 'null');
  if (!user || user.role !== 'admin') {
    window.location.href = 'auth.html?mode=admin';
    return false;
  }
  return true;
}

function signOut() {
  localStorage.removeItem('arpin_user');
  window.location.href = 'auth.html';
}

function formatRupee(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast-item toast-${type}`;
  toast.innerHTML = `<i class="fa-solid fa-bolt" style="color: var(--accent-color);"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

function updateBadgeCounts() {
  const cartBadge = document.querySelectorAll('.cart-badge-count');
  const wishlistBadge = document.querySelectorAll('.wishlist-badge-count');

  const cartCount = getCartItemCount();
  const wishlistCount = state.wishlist.length;

  cartBadge.forEach(b => b.textContent = cartCount);
  wishlistBadge.forEach(b => b.textContent = wishlistCount);
}

function getCartItemCount() {
  return state.cart.reduce((sum, item) => sum + Math.max(0, Number(item.qty) || 0), 0);
}

function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast("Removed from Wishlist", "info");
  } else {
    state.wishlist.push(productId);
    showToast("Added to Wishlist!", "success");
  }
  state.saveWishlist();

  document.querySelectorAll(`.wishlist-btn[data-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle('active', state.wishlist.includes(productId));
  });
}

function addToCart(productId, qty = 1, size = 'L') {
  const product = state.products.find(p => p.id === Number(productId));
  if (!product) return;

  const existing = state.cart.find(item => item.id === Number(productId) && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
      size: size,
      qty: qty
    });
  }

  state.saveCart();
  showToast(`Added "${product.title}" (${size}) to Bag!`, "success");
}

function changeProductCardQty(productId, delta, maxQty) {
  const quantityElement = document.getElementById(`product-qty-${productId}`);
  if (!quantityElement) return;
  const currentQty = Number(quantityElement.textContent) || 1;
  const nextQty = Math.min(Math.max(currentQty + delta, 1), Number(maxQty) || 1);
  updateCartQty(productId, 'L', nextQty);
  renderProductCardActions(productId);
}

function addProductCardToCart(productId) {
  addToCart(productId);
  renderProductCardActions(productId);
}

function renderProductCardActions(productId) {
  const actions = document.getElementById(`product-actions-${productId}`);
  const product = state.products.find(item => item.id === Number(productId));
  if (!actions || !product) return;

  const cartItem = state.cart.find(item => item.id === Number(productId) && item.size === 'L');
  if (!cartItem) {
    actions.innerHTML = `<button class="btn btn-sm btn-yellow" onclick="addProductCardToCart(${product.id})">+ Add</button>`;
    return;
  }

  actions.innerHTML = `
    <div class="product-qty-control" aria-label="Choose quantity for ${product.title}">
      <button type="button" aria-label="Decrease quantity" onclick="changeProductCardQty(${product.id}, -1, ${product.stock})">−</button>
      <span id="product-qty-${product.id}">${cartItem.qty}</span>
      <button type="button" aria-label="Increase quantity" onclick="changeProductCardQty(${product.id}, 1, ${product.stock})">+</button>
    </div>
  `;
}

function removeFromCart(productId, size) {
  state.cart = state.cart.filter(item => !(item.id === Number(productId) && item.size === size));
  state.saveCart();
  showToast("Item removed from Bag", "info");
}

function updateCartQty(productId, size, newQty) {
  const quantity = Math.max(0, Math.floor(Number(newQty) || 0));
  if (quantity === 0) {
    removeFromCart(productId, size);
    return;
  }
  const item = state.cart.find(i => i.id === Number(productId) && i.size === size);
  if (item) {
    item.qty = quantity;
    state.saveCart();
  }
}

function getCartTotals(promoCode = '') {
  const subtotal = state.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
  let discount = 0;
  if (promoCode.toUpperCase() === 'ARPIN10') {
    discount = Math.round(subtotal * 0.1);
  }
  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 50;
  const total = subtotal - discount + shipping;
  return { subtotal, discount, shipping, total };
}

function isCodUnpaidOrder(order) {
  return order.paymentStatus === 'COD - Unpaid';
}

function createProductCardHTML(p) {
  const isWishlisted = state.wishlist.includes(p.id);
  const discountPercent = Math.round((1 - p.price / p.originalPrice) * 100);

  return `
    <div class="product-card">
      <div class="card-img-container">
        <span class="card-yellow-badge">${discountPercent}% OFF</span>
        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${p.id}" onclick="toggleWishlist(${p.id})">
          <i class="fa-solid fa-heart"></i>
        </button>
        <a href="product-detail.html?id=${p.id}">
          <img src="${p.image}" alt="${p.title}" loading="lazy">
        </a>
      </div>
      <div class="card-info">
        <span class="card-cat-tag">${p.department} • ${p.subcategory}</span>
        <h3 class="card-title"><a href="product-detail.html?id=${p.id}">${p.title}</a></h3>
        <div class="card-price-row">
          <div>
            <span class="price-val">${formatRupee(p.price)}</span>
            <span class="orig-price-val">${formatRupee(p.originalPrice)}</span>
          </div>
          <div id="product-actions-${p.id}" class="product-card-actions">
            <button class="btn btn-sm btn-yellow" onclick="addProductCardToCart(${p.id})">+ Add</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 3. Interactive Hero Carousel Logic
function initHeroCarousel() {
  const track = document.getElementById('hero-carousel-track');
  const prevBtn = document.getElementById('carousel-prev-btn');
  const nextBtn = document.getElementById('carousel-next-btn');
  const dotsContainer = document.getElementById('carousel-dots-container');

  if (!track) return;

  const slides = track.querySelectorAll('.carousel-slide');
  let currentIndex = 0;
  let autoplayTimer;

  // Build Dots
  dotsContainer.innerHTML = Array.from(slides).map((_, i) => `
    <div class="dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
  `).join('');

  const dots = dotsContainer.querySelectorAll('.dot');

  function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4500);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  prevBtn?.addEventListener('click', () => {
    goToSlide(currentIndex - 1);
    startAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    goToSlide(currentIndex + 1);
    startAutoplay();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.index);
      goToSlide(idx);
      startAutoplay();
    });
  });

  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}

function initNavbar() {
  updateBadgeCounts();

  document.querySelectorAll('.header-right-group').forEach(group => {
    if (group.querySelector('.header-search')) return;
    group.insertAdjacentHTML('afterbegin', `
      <form class="header-search" role="search">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <input class="search-input" type="search" name="search" placeholder="Search products..." aria-label="Search products">
        <button type="submit" title="Search products" aria-label="Search products"><i class="fa-solid fa-arrow-right"></i></button>
      </form>
    `);
  });

  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  const searchInputs = document.querySelectorAll('.search-input');
  searchInputs.forEach(input => {
    const form = input.closest('form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = input.value.trim();
      window.location.href = query
        ? `shop.html?search=${encodeURIComponent(query)}`
        : 'shop.html';
    });
  });
}

function initHomePage() {
  initHeroCarousel();
  const container = document.getElementById('trending-products-grid');
  if (!container) return;

  container.innerHTML = state.products.slice(0, 8).map(createProductCardHTML).join('');
}

function initShopPage() {
  const grid = document.getElementById('shop-products-grid');
  const itemCountEl = document.getElementById('shop-item-count');
  const deptTabs = document.querySelectorAll('.dept-tab');
  const subCatFilters = document.querySelectorAll('.sub-cat-item');
  const priceChips = document.querySelectorAll('.price-chip-btn');
  const priceSlider = document.getElementById('shop-price-slider');
  const priceValBadge = document.getElementById('shop-price-val-badge');

  if (!grid) return;

  const urlParams = new URLSearchParams(window.location.search);
  const searchQuery = urlParams.get('search')?.toLowerCase() || '';
  let activeDept = urlParams.get('dept')?.toUpperCase() || (searchQuery ? 'ALL' : 'MEN');
  let activeSubCat = urlParams.get('subcategory') || 'ALL';
  let activePriceRange = 'ALL';
  let maxPrice = 5000;

  deptTabs.forEach(tab => {
    if (tab.dataset.dept === activeDept) {
      deptTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    }
  });

  function filterAndRender() {
    let filtered = [...state.products];

    if (activeDept && activeDept !== 'ALL') {
      filtered = filtered.filter(p => p.department === activeDept);
    }

    if (activeSubCat && activeSubCat !== 'ALL') {
      filtered = filtered.filter(p => p.subcategory.toUpperCase() === activeSubCat.toUpperCase());
    }

    if (searchQuery) {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(searchQuery) || p.department.toLowerCase().includes(searchQuery) || p.category.toLowerCase().includes(searchQuery) || p.subcategory.toLowerCase().includes(searchQuery));
    }

    // Filter by Price Chip
    if (activePriceRange === 'under-1500') {
      filtered = filtered.filter(p => p.price <= 1500);
    } else if (activePriceRange === '1500-2500') {
      filtered = filtered.filter(p => p.price >= 1500 && p.price <= 2500);
    } else if (activePriceRange === '2500-3500') {
      filtered = filtered.filter(p => p.price >= 2500 && p.price <= 3500);
    } else if (activePriceRange === 'above-3500') {
      filtered = filtered.filter(p => p.price >= 3500);
    }

    // Filter by Price Slider
    filtered = filtered.filter(p => p.price <= maxPrice);

    if (itemCountEl) itemCountEl.textContent = `${filtered.length} Items Found`;
    if (priceValBadge) priceValBadge.textContent = formatRupee(maxPrice);

    const heroTitle = document.getElementById('shop-hero-title');
    if (heroTitle) {
      if (activeDept === 'MEN') heroTitle.innerHTML = 'EXPLORE <span>MEN\'S WEAR</span>';
      else if (activeDept === 'WOMEN') heroTitle.innerHTML = 'EXPLORE <span>WOMEN\'S WEAR</span>';
      else if (activeDept === 'SNEAKERS') heroTitle.innerHTML = 'EXPLORE <span>SNEAKERS & KICKS</span>';
      else if (activeDept === 'FOOTWEAR') heroTitle.innerHTML = 'EXPLORE <span>FOOTWEAR</span>';
      else if (activeDept === 'ELECTRONICS') heroTitle.innerHTML = 'EXPLORE <span>ELECTRONICS</span>';
      else if (activeDept === 'GROCERY') heroTitle.innerHTML = 'EXPLORE <span>GROCERY</span>';
      else if (activeDept === 'STATIONERY') heroTitle.innerHTML = 'EXPLORE <span>STATIONERY</span>';
      else if (activeDept === 'HOME') heroTitle.innerHTML = 'EXPLORE <span>HOME ESSENTIALS</span>';
      else if (activeDept === 'BEAUTY') heroTitle.innerHTML = 'EXPLORE <span>BEAUTY</span>';
      else if (activeDept === 'TOYS') heroTitle.innerHTML = 'EXPLORE <span>TOYS</span>';
      else if (activeDept === 'SPORTS') heroTitle.innerHTML = 'EXPLORE <span>SPORTS</span>';
      else heroTitle.innerHTML = 'EXPLORE <span>CATALOG</span>';
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
          <i class="fa-solid fa-tags" style="font-size: 48px; color: var(--accent-color); margin-bottom: 16px;"></i>
          <h3>No Items Match Your Price Filter</h3>
          <p style="color: var(--text-muted); margin-bottom: 20px;">Try adjusting your price chips or range slider.</p>
          <button class="btn btn-yellow" onclick="window.location.href='shop.html?dept=${activeDept}'">Reset Price Filters</button>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map(createProductCardHTML).join('');
    }
  }

  // Price Chip Click Handler
  priceChips.forEach(chip => {
    chip.addEventListener('click', () => {
      priceChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activePriceRange = chip.dataset.price;
      filterAndRender();
    });
  });

  // Price Slider Input Handler
  priceSlider?.addEventListener('input', (e) => {
    maxPrice = Number(e.target.value);
    filterAndRender();
  });

  deptTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      deptTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeDept = tab.dataset.dept;
      filterAndRender();
    });
  });

  subCatFilters.forEach(btn => {
    btn.addEventListener('click', (e) => {
      subCatFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeSubCat = btn.dataset.subcat;
      filterAndRender();
    });
  });

  filterAndRender();
}

function initProductDetailPage() {
  const container = document.getElementById('product-detail-container');
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = Number(urlParams.get('id')) || 301;

  const product = state.products.find(p => p.id === productId) || state.products[0];

  container.innerHTML = `
    <div style="margin-bottom: 20px; font-size: 13px; color: var(--text-muted);">
      <a href="index.html">Home</a> / <a href="shop.html?dept=${product.department}">${product.department}</a> / <strong style="color: var(--primary-color);">${product.title}</strong>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; background: #FFFFFF; padding: 36px; border-radius: var(--radius-lg); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);">
      <div>
        <img id="detail-main-img" src="${product.image}" alt="${product.title}" style="width: 100%; height: 360px; object-fit: contain; border-radius: var(--radius-md);">
      </div>

      <div>
        <span style="background: var(--accent-color); color: var(--primary-color); font-weight: 900; font-size: 11px; padding: 4px 10px; border-radius: 99px; text-transform: uppercase;">${product.badge}</span>
        <h1 style="font-size: 28px; font-weight: 900; margin: 10px 0; text-transform: uppercase; color: var(--primary-color);">${product.title}</h1>
        <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">Department: <strong>${product.department}</strong> | Subcategory: <strong>${product.subcategory}</strong></div>

        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 20px;">
          <span style="font-size: 32px; font-weight: 900; color: var(--primary-color);">${formatRupee(product.price)}</span>
          <span style="font-size: 18px; color: var(--text-muted); text-decoration: line-through;">${formatRupee(product.originalPrice)}</span>
          <span style="background: var(--accent-color); color: var(--primary-color); font-weight: 900; font-size: 12px; padding: 4px 10px; border-radius: 99px;">${Math.round((1 - product.price/product.originalPrice)*100)}% OFF</span>
        </div>

        <p style="color: var(--text-muted); margin-bottom: 24px; font-size: 14px;">${product.description}</p>

        <div style="margin-bottom: 24px;">
          <span style="display: block; font-weight: 800; font-size: 13px; text-transform: uppercase; margin-bottom: 8px;">Select Size:</span>
          <div class="size-chips-wrapper">
            <button class="size-chip" onclick="document.querySelectorAll('.size-chip').forEach(c=>c.classList.remove('active')); this.classList.add('active'); window.selectedSize='S';">S</button>
            <button class="size-chip" onclick="document.querySelectorAll('.size-chip').forEach(c=>c.classList.remove('active')); this.classList.add('active'); window.selectedSize='M';">M</button>
            <button class="size-chip active" onclick="document.querySelectorAll('.size-chip').forEach(c=>c.classList.remove('active')); this.classList.add('active'); window.selectedSize='L';">L</button>
            <button class="size-chip" onclick="document.querySelectorAll('.size-chip').forEach(c=>c.classList.remove('active')); this.classList.add('active'); window.selectedSize='XL';">XL</button>
            <button class="size-chip" onclick="document.querySelectorAll('.size-chip').forEach(c=>c.classList.remove('active')); this.classList.add('active'); window.selectedSize='XXL';">XXL</button>
          </div>
        </div>

        <div style="display: flex; gap: 16px; align-items: center;">
          <button class="btn btn-yellow" style="flex: 1; padding: 16px;" onclick="addToCart(${product.id}, 1, window.selectedSize || 'L')">
            <i class="fa-solid fa-bag-shopping"></i> ADD TO BAG
          </button>
          <button class="icon-btn" style="width: 50px; height: 50px;" onclick="toggleWishlist(${product.id})">
            <i class="fa-solid fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function initCartPage() {
  const tableBody = document.getElementById('cart-table-body');
  const summaryBox = document.getElementById('cart-summary-box');
  if (!tableBody) return;

  function renderCart() {
    const countLabel = document.getElementById('cart-item-count');
    if (countLabel) countLabel.textContent = `(${getCartItemCount()} ${getCartItemCount() === 1 ? 'item' : 'items'})`;

    if (state.cart.length === 0) {
      document.getElementById('cart-layout-container').innerHTML = `
        <div style="text-align: center; padding: 60px 20px; grid-column: 1 / -1;">
          <i class="fa-solid fa-bag-shopping" style="font-size: 48px; color: var(--accent-color); margin-bottom: 16px;"></i>
          <h2>Your Bag Is Empty</h2>
          <p style="color: var(--text-muted); margin-bottom: 20px;">Explore Men, Women, and Sneakers collections.</p>
          <a href="shop.html?dept=MEN" class="btn btn-yellow">Explore Catalog</a>
        </div>
      `;
      return;
    }

    tableBody.innerHTML = state.cart.map(item => `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: 14px;">
            <img src="${item.image}" alt="${item.title}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;">
            <div>
              <h4 style="font-size: 14px; font-weight: 700;"><a href="product-detail.html?id=${item.id}">${item.title}</a></h4>
              <span style="font-size: 11px; color: var(--primary-color); font-weight: 800;">Size: ${item.size}</span>
            </div>
          </div>
        </td>
        <td style="font-weight: 800;">${formatRupee(item.price)}</td>
        <td>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button class="btn btn-sm btn-outline-purple cart-qty-button" style="padding: 4px 10px;" aria-label="Decrease ${item.title} quantity" onclick="updateCartQty(${item.id}, '${item.size}', ${item.qty - 1}); initCartPage();">-</button>
            <span style="font-weight: 800;">${item.qty}</span>
            <button class="btn btn-sm btn-outline-purple cart-qty-button" style="padding: 4px 10px;" aria-label="Increase ${item.title} quantity" onclick="updateCartQty(${item.id}, '${item.size}', ${item.qty + 1}); initCartPage();">+</button>
          </div>
        </td>
        <td style="font-weight: 900; color: var(--primary-color);">${formatRupee(item.price * item.qty)}</td>
        <td>
          <button class="icon-btn" style="width: 32px; height: 32px;" onclick="removeFromCart(${item.id}, '${item.size}'); initCartPage();">
            <i class="fa-solid fa-trash-can" style="color: #EF4444;"></i>
          </button>
        </td>
      </tr>
    `).join('');

    const promoInput = document.getElementById('promo-code-input')?.value || '';
    const { subtotal, discount, shipping, total } = getCartTotals(promoInput);

    summaryBox.innerHTML = `
      <h3 style="font-size: 18px; font-weight: 900; margin-bottom: 16px; text-transform: uppercase;">Order Summary <span class="summary-item-count">(${getCartItemCount()} items)</span></h3>
      
      <div style="display: flex; gap: 8px; margin-bottom: 20px;">
        <input type="text" id="promo-code-input" placeholder="Promo Code (ARPIN10)" class="form-input" style="padding: 8px 12px; font-size: 12px; border: 1px solid var(--border-color); border-radius: var(--radius-sm);" value="${promoInput}">
        <button class="btn btn-sm btn-purple" onclick="initCartPage()">Apply</button>
      </div>

      <div class="summary-row"><span>Subtotal</span><strong>${formatRupee(subtotal)}</strong></div>
      ${discount > 0 ? `<div class="summary-row" style="color: var(--success);"><span>Promo Discount (10%)</span><strong>-${formatRupee(discount)}</strong></div>` : ''}
      <div class="summary-row"><span>Shipping</span><strong>${shipping === 0 ? 'FREE' : formatRupee(shipping)}</strong></div>
      <div class="summary-row summary-total"><span>Total Payable</span><span style="color: var(--primary-color);">${formatRupee(total)}</span></div>
      <a href="checkout.html" class="btn btn-yellow btn-block" style="margin-top: 20px;">PROCEED TO CHECKOUT</a>
    `;
  }

  renderCart();
}

function initCheckoutPage() {
  const summaryBox = document.getElementById('checkout-summary');
  const form = document.getElementById('checkout-form');
  if (!summaryBox || !form) return;

  const button = document.getElementById('checkout-pay-button');
  const message = document.getElementById('checkout-payment-message');
  const checkStatusButton = document.getElementById('checkout-check-status');
  if (form.dataset.paymentInitialized) return;
  form.dataset.paymentInitialized = 'true';
  let paymentInProgress = false;
  let activeOrder = null;
  let razorpayScriptPromise = null;

  const getSelectedPaymentMethod = () =>
    form.querySelector('input[name="payment-method"]:checked')?.value || 'all';

  const setStatusCheckVisible = (visible) => {
    checkStatusButton.hidden = !visible;
    checkStatusButton.style.display = visible ? 'inline-flex' : 'none';
  };

  const renderSummary = (items, total) => {
    summaryBox.innerHTML = `
      <h3 style="font-size: 16px; font-weight: 900; text-transform: uppercase; margin-bottom: 16px;">Bag Items (${items.reduce((count, item) => count + item.qty, 0)} items)</h3>
      <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
        ${items.map(item => `
          <div style="display: flex; align-items: center; justify-content: space-between; font-size: 13px;">
            <span>${item.title} (${item.size}) x${item.qty}</span>
            <strong>${formatRupee(item.price * item.qty)}</strong>
          </div>
        `).join('')}
      </div>
      <div class="summary-row summary-total"><span>Total</span><span style="color: var(--primary-color);">${formatRupee(total)}</span></div>
    `;
  };

  const setPaymentMessage = (text, type = 'info') => {
    message.textContent = text;
    message.style.color = type === 'error' ? 'var(--danger)' : type === 'success' ? 'var(--success)' : 'var(--text-muted)';
  };

  const setSubmitting = (submitting) => {
    paymentInProgress = submitting;
    button.disabled = submitting || state.cart.length === 0;
    button.textContent = submitting
      ? 'PROCESSING...'
      : getSelectedPaymentMethod() === 'cod' ? 'PLACE COD ORDER' : 'PAY SECURELY NOW';
  };

  const loadRazorpay = () => {
    if (window.Razorpay) return Promise.resolve();
    if (razorpayScriptPromise) return razorpayScriptPromise;
    razorpayScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = resolve;
      script.onerror = () => {
        razorpayScriptPromise = null;
        reject(new Error('Razorpay Checkout could not be loaded. Check your internet connection and try again.'));
      };
      document.head.appendChild(script);
    });
    return razorpayScriptPromise;
  };

  const finishPaidOrder = (payment) => {
    if (!activeOrder || payment.status !== 'paid') {
      setPaymentMessage('Payment is still pending confirmation. Your order has not been confirmed yet.');
      setSubmitting(false);
      return;
    }

    state.orders.unshift({
      id: activeOrder.publicOrderId,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      total: payment.total,
      status: 'Processing',
      paymentStatus: 'Paid',
      paymentMethod: 'Razorpay',
      items: payment.items
    });
    state.saveOrders();
    state.cart = [];
    state.saveCart();
    setPaymentMessage('Payment verified. Redirecting to your orders...', 'success');
    showToast('Payment successful! Redirecting to orders...', 'success');
    window.setTimeout(() => { window.location.href = 'orders.html'; }, 1000);
  };

  renderSummary(state.cart, getCartTotals().total);
  form.querySelectorAll('input[name="payment-method"]').forEach((input) => {
    input.addEventListener('change', () => {
      setPaymentMessage(input.value === 'cod'
        ? 'Cash on Delivery is unpaid until delivery and is saved only in this browser.'
        : 'Online payments are processed by Razorpay using methods enabled on your account.');
      setSubmitting(false);
    });
  });
  setSubmitting(false);
  if (state.cart.length === 0) {
    setPaymentMessage('Your bag is empty. Add products before checking out.');
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (paymentInProgress || state.cart.length === 0) return;
    if (getSelectedPaymentMethod() === 'cod') {
      setSubmitting(true);
      const { total } = getCartTotals();
      state.orders.unshift({
        id: `ARP-COD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        total,
        status: 'Processing',
        paymentStatus: 'COD - Unpaid',
        paymentMethod: 'Cash on Delivery',
        items: state.cart.map(item => ({
          title: item.title,
          qty: item.qty,
          price: item.price,
          size: item.size,
          image: item.image
        }))
      });
      state.saveOrders();
      state.cart = [];
      state.saveCart();
      setPaymentMessage('COD order saved in this browser. Payment is due on delivery.', 'success');
      showToast('COD order saved. Payment is due on delivery.', 'success');
      window.setTimeout(() => { window.location.href = 'orders.html'; }, 1000);
      return;
    }

    setSubmitting(true);
    setPaymentMessage('Preparing your secure payment...');

    try {
      const fields = form.querySelectorAll('.form-input');
      let order = activeOrder;
      if (!order) {
        const response = await fetch('/api/payments/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: state.cart.map(item => ({ id: item.id, qty: item.qty, size: item.size })),
            shipping: {
              name: fields[0].value,
              phone: fields[1].value,
              street: fields[2].value,
              city: fields[3].value,
              state: fields[4].value,
              pincode: fields[5].value
            }
          })
        });
        order = await response.json();
        if (!response.ok) throw new Error(order.error || 'Unable to start payment. Please try again.');
        activeOrder = order;
      }
      renderSummary(order.items, order.total);
      await loadRazorpay();
      setStatusCheckVisible(false);

      const selectedMethod = getSelectedPaymentMethod();
      const methodLabels = {
        upi: 'UPI',
        card: 'Cards',
        netbanking: 'Net Banking',
        wallet: 'Wallets'
      };
      const checkoutMethodConfig = selectedMethod === 'all' ? undefined : {
        display: {
          blocks: {
            selected_method: {
              name: `Pay via ${methodLabels[selectedMethod]}`,
              instruments: [{ method: selectedMethod }]
            }
          },
          sequence: ['block.selected_method'],
          preferences: { show_default_blocks: false }
        }
      };
      let paymentFailureMessage = null;
      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Arpin Vibe',
        description: 'Order payment',
        order_id: order.orderId,
        prefill: { name: fields[0].value.trim(), contact: fields[1].value.trim() },
        theme: { color: '#24133f' },
        ...(checkoutMethodConfig ? { config: checkoutMethodConfig } : {}),
        modal: {
          ondismiss: () => {
            setPaymentMessage(
              paymentFailureMessage || 'Payment cancelled. Your bag is unchanged and no order has been confirmed.',
              paymentFailureMessage ? 'error' : 'info'
            );
            setStatusCheckVisible(true);
            setSubmitting(false);
          }
        },
        handler: async (result) => {
          setPaymentMessage('Verifying your payment securely...');
          try {
            const verificationResponse = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderId: result.razorpay_order_id,
                paymentId: result.razorpay_payment_id,
                signature: result.razorpay_signature,
                checkoutToken: order.checkoutToken
              })
            });
            const verification = await verificationResponse.json();
            if (verification.status === 'paid') {
              finishPaidOrder(verification);
            } else if (verification.status === 'pending') {
              setPaymentMessage('Payment is pending confirmation. Your order has not been confirmed yet.');
              setStatusCheckVisible(true);
              setSubmitting(false);
            } else {
              throw new Error(verification.error || 'Payment could not be verified.');
            }
          } catch (error) {
            setPaymentMessage(error.message || 'Payment verification failed. Your bag has not been cleared.', 'error');
            showToast('Payment verification failed. Please contact support before retrying.', 'error');
            setStatusCheckVisible(true);
            setSubmitting(false);
          }
        }
      });

      checkout.on('payment.failed', (failure) => {
        const reason = failure.error?.description || 'Payment was not completed.';
        paymentFailureMessage = `${reason} Your bag is unchanged.`;
        setPaymentMessage(paymentFailureMessage, 'error');
      });
      checkout.open();
    } catch (error) {
      setPaymentMessage(error.message || 'Unable to start payment. Please try again.', 'error');
      setSubmitting(false);
    }
  });

  checkStatusButton.addEventListener('click', async () => {
    if (!activeOrder) return;
    checkStatusButton.disabled = true;
    setPaymentMessage('Checking payment status with Razorpay...');
    try {
      const response = await fetch(`/api/payments/orders/${encodeURIComponent(activeOrder.orderId)}/status`, {
        headers: { 'X-Checkout-Token': activeOrder.checkoutToken }
      });
      const status = await response.json();
      if (!response.ok) throw new Error(status.error || 'Unable to retrieve payment status.');
      if (status.status === 'paid') {
        finishPaidOrder(status);
      } else {
        setPaymentMessage(status.status === 'failed'
          ? 'Razorpay reports that payment failed. Your bag is unchanged.'
          : 'Razorpay has not confirmed payment yet. You can check again shortly.');
      }
    } catch (error) {
      setPaymentMessage(error.message || 'Unable to retrieve payment status. Please try again.', 'error');
    } finally {
      checkStatusButton.disabled = false;
    }
  });
}

function initWishlistPage() {
  const container = document.getElementById('wishlist-grid-container');
  if (!container) return;

  const items = state.products.filter(p => state.wishlist.includes(p.id));
  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
        <i class="fa-solid fa-heart" style="font-size: 48px; color: var(--accent-color); margin-bottom: 16px;"></i>
        <h3>Your Wishlist is Empty</h3>
        <a href="shop.html?dept=MEN" class="btn btn-yellow" style="margin-top: 16px;">Browse Collection</a>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(createProductCardHTML).join('');
}

function initOrdersPage() {
  const container = document.getElementById('orders-list-container');
  if (!container) return;

  container.innerHTML = state.orders.map(o => `
    <div style="background: #FFFFFF; border-radius: var(--radius-md); border: 1px solid var(--border-color); padding: 20px; margin-bottom: 20px;">
      <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
        <div><strong>Order #${o.id}</strong> <span style="font-size: 12px; color: var(--text-muted);">(${o.date})</span></div>
        <span style="background: ${isCodUnpaidOrder(o) ? '#FEF3C7' : '#ECFDF5'}; color: ${isCodUnpaidOrder(o) ? '#92400E' : '#059669'}; font-size: 11px; font-weight: 900; padding: 4px 10px; border-radius: 99px;">${isCodUnpaidOrder(o) ? '🕒 COD - Unpaid' : `🟢 ${o.status}`}</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 10px;">
        ${o.items.map(i => `
          <div style="display: flex; align-items: center; justify-content: space-between; font-size: 13px;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <img src="${i.image}" alt="thumb" style="width: 40px; height: 40px; border-radius: 6px; object-fit: cover;">
              <span>${i.title} (${i.size || 'L'}) x${i.qty}</span>
            </div>
            <strong>${formatRupee(i.price * i.qty)}</strong>
          </div>
        `).join('')}
      </div>
      <div style="margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 16px; font-weight: 900; color: var(--primary-color);">Total: ${formatRupee(o.total)}</span>
        ${isCodUnpaidOrder(o) ? '<span style="font-size: 12px; color: var(--text-muted);">Local-only record; not dispatched.</span>' : '<button class="btn btn-sm btn-outline-purple" onclick="showToast(\'Package tracking: Out for delivery via BlueDart\', \'info\')">Track Package</button>'}
      </div>
    </div>
  `).join('');
}

function initAdminPage() {
  if (!document.getElementById('admin-kpi-sales') && !document.getElementById('admin-products-table')) return;
  if (!requireAdmin()) return;
  const kpiSales = document.getElementById('admin-kpi-sales');
  const kpiOrders = document.getElementById('admin-kpi-orders');
  const kpiProducts = document.getElementById('admin-kpi-products');
  const ordersTable = document.getElementById('admin-recent-orders-table');
  const productsTable = document.getElementById('admin-products-table');
  const productForm = document.getElementById('admin-product-form');
  const formTitle = document.getElementById('admin-product-form-title');
  const productIdInput = document.getElementById('admin-product-id');

  document.getElementById('admin-add-product')?.addEventListener('click', () => {
    productForm?.reset();
    if (productIdInput) productIdInput.value = '';
    if (formTitle) formTitle.textContent = 'Add product';
    productForm?.querySelector('[name="title"]')?.focus();
  });

  const render = () => {
    const paidOrders = state.orders.filter(order => !isCodUnpaidOrder(order));
    const revenue = paidOrders.reduce((sum, order) => sum + Number(order.total || 0), 0) + 248900;
    if (kpiSales) kpiSales.textContent = formatRupee(revenue);
    if (kpiOrders) kpiOrders.textContent = state.orders.length + 168;
    if (kpiProducts) kpiProducts.textContent = state.products.length;

    if (ordersTable) {
      ordersTable.innerHTML = state.orders.slice(0, 8).map(o => `
        <tr>
          <td>${o.id}</td><td>Creative Member</td><td>${o.date}</td>
          <td class="admin-money">${formatRupee(o.total)}</td><td><span class="admin-status ${isCodUnpaidOrder(o) ? 'cod-unpaid' : 'paid'}" style="${isCodUnpaidOrder(o) ? 'background: #FEF3C7; color: #92400E;' : ''}">${isCodUnpaidOrder(o) ? 'COD - Unpaid' : 'Paid'}</span></td>
          <td><select class="admin-status-select" data-order-id="${o.id}"><option ${o.status === 'Processing' ? 'selected' : ''}>Processing</option><option ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option><option ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option></select></td>
        </tr>`).join('') || '<tr><td colspan="6" class="admin-empty">No orders yet. New checkout orders will appear here.</td></tr>';
    }

    if (productsTable) {
      productsTable.innerHTML = state.products.slice(0, 30).map(p => `
        <tr><td><img class="admin-product-thumb" src="${p.image}" alt=""></td><td><strong>${p.title}</strong><small>${p.department} / ${p.subcategory}</small></td><td>${formatRupee(p.price)}</td><td>${p.stock}</td><td><button class="icon-btn admin-edit-product" data-id="${p.id}" title="Edit product"><i class="fa-solid fa-pen"></i></button><button class="icon-btn admin-delete-product" data-id="${p.id}" title="Delete product"><i class="fa-solid fa-trash"></i></button></td></tr>`).join('');
    }
  };

  ordersTable?.addEventListener('change', (event) => {
    const order = state.orders.find(item => item.id === event.target.dataset.orderId);
    if (order) { order.status = event.target.value; state.saveOrders(); showToast('Order status updated.', 'success'); }
  });

  productForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(productForm).entries());
    const existing = state.products.find(product => product.id === Number(data.id));
    if (existing) Object.assign(existing, { title: data.title, department: data.department, subcategory: data.subcategory, price: Number(data.price), stock: Number(data.stock), originalPrice: Math.max(Number(data.price), existing.originalPrice || Number(data.price)), description: data.description || existing.description });
    else state.products.unshift({ id: Date.now(), title: data.title, department: data.department, category: data.subcategory, subcategory: data.subcategory, fit: 'Standard Fit', price: Number(data.price), originalPrice: Math.round(Number(data.price) * 1.3), rating: 4.5, reviewsCount: 0, image: data.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=75', badge: 'New Arrival', stock: Number(data.stock), description: data.description || 'A new Arpin Vibe catalog product.' });
    localStorage.setItem('arpin_products', JSON.stringify(state.products));
    productForm.reset(); productIdInput.value = ''; if (formTitle) formTitle.textContent = 'Add product'; render(); showToast('Catalog updated.', 'success');
  });

  productsTable?.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const product = state.products.find(item => item.id === Number(button.dataset.id));
    if (!product) return;
    if (button.classList.contains('admin-delete-product')) {
      state.products = state.products.filter(item => item.id !== product.id); localStorage.setItem('arpin_products', JSON.stringify(state.products)); render(); showToast('Product removed.', 'info'); return;
    }
    productIdInput.value = product.id; productForm.elements.title.value = product.title; productForm.elements.department.value = product.department; productForm.elements.subcategory.value = product.subcategory; productForm.elements.price.value = product.price; productForm.elements.stock.value = product.stock; productForm.elements.image.value = product.image; productForm.elements.description.value = product.description || ''; if (formTitle) formTitle.textContent = 'Edit product'; window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('admin-sign-out')?.addEventListener('click', signOut);
  render();
}

function initPerformancePage() {
  if (!document.getElementById('performance-page') || !requireAdmin()) return;
  const paidOrders = state.orders.filter(order => !isCodUnpaidOrder(order));
  const revenue = paidOrders.reduce((sum, order) => sum + Number(order.total || 0), 0) + 248900;
  const setText = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = value; };
  setText('performance-revenue', formatRupee(revenue));
  setText('performance-aov', formatRupee(Math.round(revenue / Math.max(paidOrders.length + 168, 1))));
  setText('performance-products', state.products.length);
  setText('performance-stock', state.products.reduce((sum, product) => sum + Number(product.stock || 0), 0));
  const topProducts = [...state.products].sort((a, b) => (b.rating * b.reviewsCount) - (a.rating * a.reviewsCount)).slice(0, 5);
  const list = document.getElementById('performance-products-list');
  if (list) list.innerHTML = topProducts.map((product, index) => `<li><span><b>0${index + 1}</b>${product.title}</span><strong>${product.rating.toFixed(1)} <i class="fa-solid fa-star"></i></strong></li>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAuthPage();
  initHomePage();
  initShopPage();
  initProductDetailPage();
  initCartPage();
  initCheckoutPage();
  initWishlistPage();
  initOrdersPage();
  initAdminPage();
  initPerformancePage();
  document.addEventListener('arpin:products-loaded', () => {
    initHomePage();
    initShopPage();
    initWishlistPage();
    initAdminPage();
  }, { once: true });
  loadCategoryAPIProducts();
});