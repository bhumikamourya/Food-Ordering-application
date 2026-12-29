const seedFoods = [
  {
    title: "Butter Chicken",
    Description:
      "Velvety San Marzano tomato and butter gravy simmered with char-grilled chicken tikka, kasuri methi, and warm Indian spices. Served with buttered garlic naan.",
    Price: 340,
    category: "Indian",
    Image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=900&q=85",
    isVeg: false,
    rating: 4.9,
    reviewCount: 248,
    deliveryTime: "25-30 min",
    tag: "Bestseller",
    featured: true,
    inStock: true,
    calories: 560,
    serves: "1-2",
    addOns: [
      { name: "Extra Garlic Naan", price: 55 },
      { name: "Jeera Basmati Rice", price: 90 },
      { name: "Extra Cream Swirl & Butter", price: 35 }
    ]
  },
  {
    title: "Hyderabadi Dum Biryani",
    Description:
      "Long-grain aged basmati rice layered with saffron milk, slow-cooked spiced chicken, caramelized onions, and fresh mint sealed in dum style. Served with raita.",
    Price: 320,
    category: "Indian",
    Image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900&q=85",
    isVeg: false,
    rating: 4.9,
    reviewCount: 312,
    deliveryTime: "30-35 min",
    tag: "Chef's Pick",
    featured: true,
    inStock: true,
    calories: 640,
    serves: "1-2",
    addOns: [
      { name: "Double Mirchi Ka Salan", price: 45 },
      { name: "Boiled Egg (2 pcs)", price: 40 },
      { name: "Extra Raita", price: 30 }
    ]
  },
  {
    title: "Smoky Paneer Tikka",
    Description:
      "Thick cubes of fresh malai paneer marinated in hung curd, Kashmiri chili, and roasted cumin, skewered with charred bell peppers and red onions.",
    Price: 280,
    category: "Indian",
    Image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&q=85",
    isVeg: true,
    rating: 4.8,
    reviewCount: 189,
    deliveryTime: "20-25 min",
    tag: "Veg Favorite",
    featured: true,
    inStock: true,
    calories: 410,
    serves: "2",
    addOns: [
      { name: "Extra Mint Chutney", price: 25 },
      { name: "Roomali Roti (2 pcs)", price: 60 },
      { name: "Pickled Onions", price: 20 }
    ]
  },
  {
    title: "Wood-Fired Margherita",
    Description:
      "Authentic Neapolitan pizza with 48-hour fermented dough, hand-crushed San Marzano tomato sauce, fresh buffalo mozzarella, and fragrant basil leaves.",
    Price: 399,
    category: "Pizza",
    Image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&q=85",
    isVeg: true,
    rating: 4.8,
    reviewCount: 204,
    deliveryTime: "20-25 min",
    tag: "Bestseller",
    featured: true,
    inStock: true,
    calories: 620,
    serves: "1-2",
    addOns: [
      { name: "Burrata Cheese Ball", price: 110 },
      { name: "Truffle Chili Honey", price: 60 },
      { name: "Roasted Garlic Dip", price: 40 }
    ]
  },
  {
    title: "Dim Sum & Spring Roll Platter",
    Description:
      "Hand-pleated steamed dumplings paired with golden crispy vegetable spring rolls and house-made toasted sesame chili crisp dipping oil.",
    Price: 260,
    category: "Chinese",
    Image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=900&q=85",
    isVeg: true,
    rating: 4.8,
    reviewCount: 156,
    deliveryTime: "20-25 min",
    tag: "Popular",
    featured: true,
    inStock: true,
    calories: 380,
    serves: "2",
    addOns: [
      { name: "Extra Chili Oil Jar", price: 45 },
      { name: "Spicy Schezwan Dip", price: 30 },
      { name: "2 Extra Dumplings", price: 75 }
    ]
  },
  {
    title: "Double Smash Cheeseburger",
    Description:
      "Two lacy-edged seared patties stacked with melted sharp cheddar, caramelized onions, crisp dill pickles, and signature smoky house sauce on brioche.",
    Price: 269,
    category: "Burgers",
    Image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85",
    isVeg: false,
    rating: 4.9,
    reviewCount: 271,
    deliveryTime: "15-20 min",
    tag: "Popular",
    featured: true,
    inStock: true,
    calories: 690,
    serves: "1",
    addOns: [
      { name: "Peri-Peri Fries", price: 95 },
      { name: "Extra Cheddar Slice", price: 35 },
      { name: "Chipotle Mayo Dip", price: 30 }
    ]
  },
  {
    title: "Delhi Chole Bhature",
    Description:
      "Slow-braised spiced chickpeas infused with roasted tea leaves, ginger, and amchur, paired with two puffy golden bhature and tangy achar.",
    Price: 160,
    category: "Indian",
    Image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=900&q=85",
    isVeg: true,
    rating: 4.7,
    reviewCount: 198,
    deliveryTime: "20-25 min",
    tag: "Classic",
    featured: false,
    inStock: true,
    calories: 590,
    serves: "1",
    addOns: [
      { name: "Extra Bhatura (1 pc)", price: 45 },
      { name: "Sweet Lassi", price: 70 }
    ]
  },
  {
    title: "Paneer Tikka Masala",
    Description:
      "Char-grilled cottage cheese cubes folded into a rich, mildly spiced tomato-cashew gravy with bell peppers and toasted cumin butter.",
    Price: 295,
    category: "Indian",
    Image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85",
    isVeg: true,
    rating: 4.7,
    reviewCount: 144,
    deliveryTime: "25-30 min",
    tag: "Veg Favorite",
    featured: false,
    inStock: true,
    calories: 480,
    serves: "1-2",
    addOns: [
      { name: "Butter Naan (2 pcs)", price: 85 },
      { name: "Steamed Basmati Rice", price: 80 }
    ]
  },
  {
    title: "Punjabi Rajma Chawal Bowl",
    Description:
      "Comforting homestyle red kidney beans slow-cooked in a ginger-tomato masala served over fluffy steamed basmati rice with kachumber salad.",
    Price: 190,
    category: "Indian",
    Image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&q=85",
    isVeg: true,
    rating: 4.6,
    reviewCount: 112,
    deliveryTime: "20-25 min",
    tag: "Comfort",
    featured: false,
    inStock: true,
    calories: 430,
    serves: "1",
    addOns: [
      { name: "Roasted Papad (2 pcs)", price: 25 },
      { name: "Masala Chaas", price: 45 }
    ]
  },
  {
    title: "Spicy Truffle Pepperoni Pizza",
    Description:
      "Hand-stretched sourdough crust topped with San Marzano sauce, aged provolone, crispy curled pepperoni, jalapeños, and hot honey.",
    Price: 469,
    category: "Pizza",
    Image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900&q=85",
    isVeg: false,
    rating: 4.8,
    reviewCount: 136,
    deliveryTime: "25-30 min",
    tag: "Spicy",
    featured: false,
    inStock: true,
    calories: 740,
    serves: "1-2",
    addOns: [
      { name: "Extra Hot Honey", price: 45 },
      { name: "Cheese Burst Crust", price: 85 }
    ]
  },
  {
    title: "Crispy Peri-Peri Paneer Burger",
    Description:
      "Golden herb-crusted paneer slab, crunchy purple slaw, pickled jalapeños, and smoky chipotle emulsion inside a warm sesame potato bun.",
    Price: 219,
    category: "Burgers",
    Image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&q=85",
    isVeg: true,
    rating: 4.6,
    reviewCount: 97,
    deliveryTime: "15-20 min",
    tag: "Crunchy",
    featured: false,
    inStock: true,
    calories: 520,
    serves: "1",
    addOns: [
      { name: "Salted French Fries", price: 79 },
      { name: "Extra Cheese Slice", price: 30 }
    ]
  },
  {
    title: "Wok-Tossed Schezwan Chow Mein",
    Description:
      "Smoky street-style noodles tossed over high flame with crunchy bell peppers, cabbage, scallions, burnt garlic, and Schezwan sauce.",
    Price: 210,
    category: "Chinese",
    Image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900&q=85",
    isVeg: true,
    rating: 4.7,
    reviewCount: 164,
    deliveryTime: "20-25 min",
    tag: "Spicy",
    featured: false,
    inStock: true,
    calories: 470,
    serves: "1-2",
    addOns: [
      { name: "Veg Manchurian Gravy", price: 110 },
      { name: "Crispy Chili Garlic Topping", price: 30 }
    ]
  },
  {
    title: "Punjabi Samosa (2 pcs)",
    Description:
      "Flaky golden pastry pyramids stuffed with spiced baby potatoes, green peas, roasted coriander seeds, and cashews. Served with chutneys.",
    Price: 60,
    category: "Breakfast",
    Image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85",
    isVeg: true,
    rating: 4.7,
    reviewCount: 220,
    deliveryTime: "15-20 min",
    tag: "Snack",
    featured: false,
    inStock: true,
    calories: 320,
    serves: "1-2",
    addOns: [
      { name: "Add Chole Topping", price: 40 },
      { name: "Masala Chai", price: 45 }
    ]
  },
  {
    title: "Mumbai Butter Pav Bhaji",
    Description:
      "Slow-mashed spiced vegetables enriched with butter, topped with cilantro and lime, served with two toasted buttered ladi pav.",
    Price: 145,
    category: "Breakfast",
    Image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=900&q=85",
    isVeg: true,
    rating: 4.8,
    reviewCount: 175,
    deliveryTime: "20-25 min",
    tag: "Street Style",
    featured: false,
    inStock: true,
    calories: 510,
    serves: "1",
    addOns: [
      { name: "Extra Butter Pav (2 pcs)", price: 45 },
      { name: "Grated Cheese Topping", price: 35 }
    ]
  },
  {
    title: "Warm Belgian Fudge Brownie",
    Description:
      "Decadent 70% dark chocolate brownie with a glossy crackled top and molten center, finished with flaky sea salt and roasted hazelnuts.",
    Price: 159,
    category: "Desserts",
    Image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85",
    isVeg: true,
    rating: 4.9,
    reviewCount: 230,
    deliveryTime: "15-20 min",
    tag: "Sweet Pick",
    featured: false,
    inStock: true,
    calories: 410,
    serves: "1",
    addOns: [
      { name: "Vanilla Bean Gelato Scoop", price: 65 },
      { name: "Warm Hot Fudge Drizzle", price: 35 }
    ]
  },
  {
    title: "Saffron Gulab Jamun (2 pcs)",
    Description:
      "Melt-in-your-mouth golden khoya dumplings steeped in warm cardamom, saffron, and rosewater syrup, garnished with pistachios.",
    Price: 80,
    category: "Desserts",
    Image: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=900&q=85",
    isVeg: true,
    rating: 4.8,
    reviewCount: 162,
    deliveryTime: "15-20 min",
    tag: "Classic",
    featured: false,
    inStock: true,
    calories: 290,
    serves: "1",
    addOns: [
      { name: "Vanilla Ice Cream Scoop", price: 60 },
      { name: "Extra 2 Pieces", price: 65 }
    ]
  },
  {
    title: "Alphonso Mango Lassi",
    Description:
      "Thick probiotic yogurt blended with ripe Alphonso mango pulp, a hint of green cardamom, and topped with toasted pistachios.",
    Price: 110,
    category: "Drinks",
    Image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=900&q=85",
    isVeg: true,
    rating: 4.8,
    reviewCount: 138,
    deliveryTime: "10-15 min",
    tag: "Refreshing",
    featured: false,
    inStock: true,
    calories: 240,
    serves: "1",
    addOns: [{ name: "Saffron Strands Garnish", price: 20 }]
  },
  {
    title: "Kulhad Masala Chai",
    Description:
      "Single-estate Assam black tea simmered with crushed ginger, green cardamom, cloves, and velvety whole milk. Sealed hot in a flask.",
    Price: 55,
    category: "Drinks",
    Image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=900&q=85",
    isVeg: true,
    rating: 4.9,
    reviewCount: 285,
    deliveryTime: "10-15 min",
    tag: "House Special",
    featured: false,
    inStock: true,
    calories: 120,
    serves: "1",
    addOns: [
      { name: "Bun Maska", price: 50 },
      { name: "Osmania Biscuits (2 pcs)", price: 35 }
    ]
  },
  {
    title: "Iced Vanilla Espresso",
    Description:
      "Double shot of medium-roast Arabica espresso poured over crystal ice with chilled milk and Madagascar vanilla syrup.",
    Price: 165,
    category: "Drinks",
    Image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=85",
    isVeg: true,
    rating: 4.7,
    reviewCount: 94,
    deliveryTime: "10-15 min",
    tag: "Chilled",
    featured: false,
    inStock: true,
    calories: 150,
    serves: "1",
    addOns: [{ name: "Extra Espresso Shot", price: 40 }]
  }
];

const seedCoupons = [
  {
    code: "FOODIE20",
    description: "20% off on orders above ₹299 (max discount ₹150)",
    discountType: "percent",
    value: 20,
    minOrder: 299,
    maxDiscount: 150,
    active: true
  },
  {
    code: "WELCOME100",
    description: "Flat ₹100 off on orders above ₹449",
    discountType: "flat",
    value: 100,
    minOrder: 449,
    maxDiscount: 100,
    active: true
  },
  {
    code: "FREEDEL",
    description: "Free doorstep delivery on orders above ₹149",
    discountType: "freeDelivery",
    value: 40,
    minOrder: 149,
    maxDiscount: 40,
    active: true
  }
];

module.exports = { seedFoods, seedCoupons };