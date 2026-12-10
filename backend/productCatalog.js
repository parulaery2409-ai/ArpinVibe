const builtInProducts = new Map([
  [301, { title: 'Embroidered Birds Navy Resort Shirt', price: 1899, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80', stock: 20 }],
  [302, { title: 'Mediterranean Architecture Sky Printed Shirt', price: 1699, image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=80', stock: 18 }],
  [303, { title: 'Rust Terracotta Cotton Linen Button Up', price: 1449, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80', stock: 25 }],
  [304, { title: 'Shadow Check Plaid Oversized Flannel Shirt', price: 1999, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80', stock: 15 }],
  [310, { title: "Women's Vintage Floral Linen Co-ord Shirt", price: 1899, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80', stock: 14 }],
  [311, { title: "Women's Pastel Oversized Graphic Drop-Shoulder Tee", price: 1299, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80', stock: 22 }],
  [312, { title: "Women's Botanical Embroidered Crop Linen Shirt", price: 1699, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80', stock: 18 }],
  [313, { title: "Women's Classic Denim Oversized Jacket", price: 2499, image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80', stock: 12 }],
  [320, { title: 'Pro Streetwave Chunky Retro High-Top Sneakers', price: 3499, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', stock: 10 }],
  [321, { title: 'Retro Platform Canvas Low-Top Sneakers', price: 2299, image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=80', stock: 16 }],
  [322, { title: 'Urban Cushion Athletic Runner Sneakers', price: 2999, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80', stock: 14 }],
  [323, { title: 'Heritage White Leather Minimalist Court Sneakers', price: 3699, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80', stock: 11 }],
  [330, { title: 'Everyday Comfort Walking Sneakers', price: 2199, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=75', stock: 20 }],
  [331, { title: 'Noise-Cancelling Wireless Headphones', price: 3299, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=75', stock: 18 }],
  [332, { title: 'Smart Fitness Band with AMOLED Display', price: 1499, image: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a2d?w=600&q=75', stock: 30 }],
  [333, { title: 'Organic Pantry Staples Gift Box', price: 899, image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=75', stock: 40 }],
  [334, { title: 'Premium Arabica Coffee Beans', price: 549, image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=75', stock: 60 }],
  [335, { title: 'Minimal Hardcover Daily Planner', price: 399, image: 'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=600&q=75', stock: 45 }],
  [336, { title: 'Studio Gel Pen and Marker Set', price: 649, image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=75', stock: 35 }],
  [337, { title: 'Soft Cotton Cushion Cover Set', price: 799, image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=75', stock: 25 }],
  [338, { title: 'Daily Care Hydrating Face Wash', price: 499, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=75', stock: 32 }],
  [339, { title: 'Build and Create STEM Blocks', price: 999, image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=75', stock: 21 }],
  [340, { title: 'Lightweight Training Yoga Mat', price: 899, image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=75', stock: 28 }],
  [400, { title: 'Classic Oxford Cotton Shirt', price: 1399, image: 'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600&q=75', stock: 20 }],
  [401, { title: 'Relaxed Black Essential Tee', price: 899, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=75', stock: 20 }],
  [402, { title: 'Indigo Utility Overshirt', price: 2299, image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=75', stock: 20 }],
  [403, { title: 'Stone Chino Trousers', price: 1799, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=75', stock: 20 }],
  [404, { title: 'Everyday Polo Shirt', price: 1199, image: 'https://images.unsplash.com/photo-1586363104868-287b7f4b9f2a?w=600&q=75', stock: 20 }],
  [405, { title: 'Lightweight Hooded Jacket', price: 2699, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=75', stock: 20 }],
  [406, { title: 'Satin Evening Blouse', price: 1599, image: 'https://images.unsplash.com/photo-1564257577054-5e5f7f3a5f32?w=600&q=75', stock: 20 }],
  [407, { title: 'Relaxed Ribbed Knit Top', price: 1199, image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=75', stock: 20 }],
  [408, { title: 'Floral Midi Summer Dress', price: 2199, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=75', stock: 20 }],
  [409, { title: 'High-Rise Straight Jeans', price: 1999, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=75', stock: 20 }],
  [410, { title: 'Tailored Everyday Blazer', price: 2899, image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&q=75', stock: 20 }],
  [411, { title: 'Soft Lounge Co-ord Set', price: 1799, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=75', stock: 20 }],
  [412, { title: 'White Everyday Court Sneakers', price: 2499, image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=75', stock: 20 }],
  [413, { title: 'Black Mesh Running Sneakers', price: 2799, image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&q=75', stock: 20 }],
  [414, { title: 'Retro Suede Gum Sole Sneakers', price: 3199, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=75', stock: 20 }],
  [415, { title: 'Canvas Skate Sneakers', price: 1899, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=75', stock: 20 }],
  [416, { title: 'Cloud Cushion Slip-On Sneakers', price: 2399, image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600&q=75', stock: 20 }],
  [417, { title: 'Premium Suede High-Tops', price: 3999, image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=75', stock: 20 }],
  [418, { title: 'Classic Leather Loafers', price: 2499, image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=75', stock: 20 }],
  [419, { title: 'Everyday Comfort Sandals', price: 999, image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=75', stock: 20 }],
  [420, { title: "Women's Block Heel Sandals", price: 1899, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=75', stock: 20 }],
  [421, { title: 'Cushioned Sports Walking Shoes', price: 2299, image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=75', stock: 20 }],
  [422, { title: 'Rainproof Travel Boots', price: 2999, image: 'https://images.unsplash.com/photo-1542840843-3349799dee7a?w=600&q=75', stock: 20 }],
  [423, { title: 'Minimal Flat Mules', price: 1399, image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=75', stock: 20 }],
  [424, { title: 'Kids Velcro School Shoes', price: 799, image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&q=75', stock: 20 }],
  [425, { title: 'Lightweight Running Trainers', price: 2599, image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=75', stock: 20 }],
  [426, { title: 'Soft Leather Everyday Boots', price: 2799, image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=75', stock: 20 }],
  [427, { title: 'Compact Bluetooth Speaker', price: 1799, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=75', stock: 20 }],
  [428, { title: 'Fast Charge Power Bank', price: 1299, image: 'https://images.unsplash.com/photo-1609592424853-9a3c2d7a8f3a?w=600&q=75', stock: 20 }],
  [429, { title: 'Mechanical Wireless Keyboard', price: 2499, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=75', stock: 20 }],
  [430, { title: 'Ergonomic Wireless Mouse', price: 899, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=75', stock: 20 }],
  [431, { title: 'Smart LED Desk Lamp', price: 1599, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=75', stock: 20 }],
  [432, { title: '4K Streaming Media Stick', price: 2999, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=75', stock: 20 }],
  [433, { title: 'Portable Fitness Smartwatch', price: 2699, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=75', stock: 20 }],
  [434, { title: 'USB-C Multiport Hub', price: 1199, image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&q=75', stock: 20 }],
  [435, { title: 'Cold-Pressed Sunflower Oil', price: 699, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=75', stock: 20 }],
  [436, { title: 'Whole Wheat Pasta Pack', price: 249, image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=600&q=75', stock: 20 }],
  [437, { title: 'Natural Raw Honey Jar', price: 449, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=75', stock: 20 }],
  [438, { title: 'Crunchy Almond Snack Pack', price: 599, image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&q=75', stock: 20 }],
  [439, { title: 'Green Tea Wellness Collection', price: 399, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=75', stock: 20 }],
  [440, { title: 'Farm Fresh Breakfast Oats', price: 299, image: 'https://images.unsplash.com/photo-1517093728432-a0440f8d45af?w=600&q=75', stock: 20 }],
  [441, { title: 'Dark Chocolate Baking Bar', price: 199, image: 'https://images.unsplash.com/photo-1548907040-4d42a42a33c7?w=600&q=75', stock: 20 }],
  [442, { title: 'Himalayan Pink Salt Grinder', price: 179, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=75', stock: 20 }],
  [443, { title: 'Hardcover Dotted Journal', price: 499, image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=75', stock: 20 }],
  [444, { title: 'Pastel Highlighter Collection', price: 299, image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&q=75', stock: 20 }],
  [445, { title: 'Desk Calendar and Memo Pad', price: 349, image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&q=75', stock: 20 }],
  [446, { title: 'Watercolour Artist Paper Pad', price: 549, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=75', stock: 20 }],
  [447, { title: 'Premium Metal Ruler Set', price: 199, image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&q=75', stock: 20 }],
  [448, { title: 'Reusable Sticky Notes Kit', price: 249, image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=75', stock: 20 }],
  [449, { title: 'Calligraphy Starter Pen Set', price: 699, image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=75', stock: 20 }],
  [450, { title: 'Canvas Pencil Case', price: 299, image: 'https://images.unsplash.com/photo-1564473185935-8a3b9b6f9f2e?w=600&q=75', stock: 20 }],
  [451, { title: 'Handwoven Cotton Throw', price: 1299, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=75', stock: 20 }],
  [452, { title: 'Ceramic Dinner Plate Set', price: 1499, image: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600&q=75', stock: 20 }],
  [453, { title: 'Glass Storage Jar Set', price: 899, image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&q=75', stock: 20 }],
  [454, { title: 'Scented Soy Candle Trio', price: 699, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&q=75', stock: 20 }],
  [455, { title: 'Minimal Wall Clock', price: 999, image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&q=75', stock: 20 }],
  [456, { title: 'Bamboo Serving Board', price: 799, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=75', stock: 20 }],
  [457, { title: 'Indoor Green Planter', price: 599, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=75', stock: 20 }],
  [458, { title: 'Plush Bath Towel Set', price: 1099, image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=75', stock: 20 }],
  [459, { title: 'Foldable Laundry Basket', price: 649, image: 'https://images.unsplash.com/photo-1610557892470-a0a8d1b9e0ad?w=600&q=75', stock: 20 }],
  [460, { title: 'Vitamin C Face Serum', price: 799, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=75', stock: 20 }],
  [461, { title: 'Nourishing Hair Care Duo', price: 899, image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=75', stock: 20 }],
  [462, { title: 'Matte Everyday Lip Color', price: 599, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&q=75', stock: 20 }],
  [463, { title: 'Gentle Body Lotion', price: 449, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=75', stock: 20 }],
  [464, { title: 'Fresh Citrus Eau de Parfum', price: 1299, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=75', stock: 20 }],
  [465, { title: 'Hydrating Sheet Mask Pack', price: 399, image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=75', stock: 20 }],
  [466, { title: 'Daily Grooming Travel Kit', price: 999, image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=600&q=75', stock: 20 }],
  [467, { title: 'Soft Blend Makeup Brush Set', price: 749, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=75', stock: 20 }],
  [468, { title: 'Aloe Vera Bath Essentials', price: 649, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=75', stock: 20 }],
  [469, { title: 'Creative Magnetic Tile Set', price: 1299, image: 'https://images.unsplash.com/photo-1594784058712-8e6c6c5a5a6d?w=600&q=75', stock: 20 }],
  [470, { title: 'Wooden Puzzle Adventure', price: 599, image: 'https://images.unsplash.com/photo-1606503153255-59d7b4c7f6e1?w=600&q=75', stock: 20 }],
  [471, { title: 'Soft Plush Cuddle Bear', price: 699, image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600&q=75', stock: 20 }],
  [472, { title: 'Remote Control Race Car', price: 1599, image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=600&q=75', stock: 20 }],
  [473, { title: 'Kids Colour and Craft Box', price: 799, image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&q=75', stock: 20 }],
  [474, { title: 'Family Strategy Board Game', price: 999, image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&q=75', stock: 20 }],
  [475, { title: 'Mini Kitchen Pretend Play Set', price: 1099, image: 'https://images.unsplash.com/photo-1599623560574-39d485900c95?w=600&q=75', stock: 20 }],
  [476, { title: 'Dinosaur Discovery Kit', price: 899, image: 'https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=600&q=75', stock: 20 }],
  [477, { title: 'Outdoor Flying Disc Set', price: 449, image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=75', stock: 20 }],
  [478, { title: 'Adjustable Dumbbell Pair', price: 1899, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=75', stock: 20 }],
  [479, { title: 'Breathable Training T-Shirt', price: 699, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=75', stock: 20 }],
  [480, { title: 'Insulated Sports Water Bottle', price: 499, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=75', stock: 20 }],
  [481, { title: 'Professional Badminton Racket', price: 1499, image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=75', stock: 20 }],
  [482, { title: 'Match Training Football', price: 899, image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=75', stock: 20 }],
  [483, { title: 'Resistance Band Fitness Set', price: 599, image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&q=75', stock: 20 }],
  [484, { title: 'Trail Running Cap', price: 399, image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&q=75', stock: 20 }],
  [485, { title: 'Compact Foam Roller', price: 799, image: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=600&q=75', stock: 20 }],
  [486, { title: 'Lightweight Cycling Gloves', price: 549, image: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=600&q=75', stock: 20 }]
]);
const allowedRemoteCategories = new Set([
  'mens-shirts',
  'womens-dresses',
  'mens-shoes',
  'womens-shoes',
  'smartphones',
  'groceries',
  'laptops',
  'home-decoration',
  'skin-care',
  'sports-accessories'
]);
const remoteCache = new Map();
const remoteCacheDurationMs = 5 * 60 * 1000;

export async function resolveProduct(productId) {
  const fixedProduct = builtInProducts.get(productId);
  if (fixedProduct) return { id: productId, ...fixedProduct };
  if (!Number.isSafeInteger(productId) || productId < 1001) return null;

  const sourceId = productId - 1000;
  const cached = remoteCache.get(productId);
  if (cached && cached.expiresAt > Date.now()) return cached.product;

  const response = await fetch(`https://dummyjson.com/products/${sourceId}`, {
    signal: AbortSignal.timeout(5000)
  });
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error(`Catalog lookup failed with HTTP ${response.status}`);
  }

  const sourceProduct = await response.json();
  if (!allowedRemoteCategories.has(sourceProduct.category)) return null;
  if (!Number.isFinite(sourceProduct.price) || sourceProduct.price <= 0) {
    throw new Error('Catalog returned an invalid product price');
  }

  const product = {
    id: productId,
    title: sourceProduct.title,
    price: Math.round(sourceProduct.price * 85),
    image: sourceProduct.thumbnail || sourceProduct.images?.[0] || '',
    stock: Number.isSafeInteger(sourceProduct.stock) ? sourceProduct.stock : 0
  };
  remoteCache.set(productId, { product, expiresAt: Date.now() + remoteCacheDurationMs });
  return product;
}

export function getBuiltInProductIds() {
  return [...builtInProducts.keys()];
}
