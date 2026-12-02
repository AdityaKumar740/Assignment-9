import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB;

if (!uri || !databaseName) {
  throw new Error("MONGODB_URI and MONGODB_DB must be set. Run with --env-file=.env.local.");
}

const vendors = [
  {
    _id: "seed-vendor-aurora",
    name: "Aurora Stone Oven",
    email: "aurora@pizzahub.demo",
    businessName: "Aurora Stone Oven",
  },
  {
    _id: "seed-vendor-nonna",
    name: "Nonna Lucia's Kitchen",
    email: "nonna@pizzahub.demo",
    businessName: "Nonna Lucia's Kitchen",
  },
  {
    _id: "seed-vendor-fire",
    name: "Fire & Dough Co.",
    email: "fireanddough@pizzahub.demo",
    businessName: "Fire & Dough Co.",
  },
];

const menuItems = [
  {
    seedKey: "margherita-classica",
    vendorId: "seed-vendor-nonna",
    itemName: "Margherita Classica",
    category: "Classic Pizzas",
    description:
      "San Marzano tomato, fior di latte, fresh basil, and cold-pressed olive oil on a 48-hour dough.",
    price: 14.5,
    location: "Riverside · Market Street",
    images: [
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "pepperoni-perfection",
    vendorId: "seed-vendor-aurora",
    itemName: "Pepperoni Perfection",
    category: "Classic Pizzas",
    description:
      "Cupped pepperoni, aged mozzarella, oregano, and a whisper of chili honey for a little kick.",
    price: 16,
    location: "Downtown · 5th Avenue",
    images: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "garden-glow",
    vendorId: "seed-vendor-fire",
    itemName: "Garden Glow",
    category: "Vegetarian Pizzas",
    description:
      "Roasted peppers, cherry tomatoes, spinach, olives, and whipped ricotta over a bright tomato base.",
    price: 15.5,
    location: "Midtown · Union Square",
    images: [
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "truffle-mushroom",
    vendorId: "seed-vendor-nonna",
    itemName: "Truffle Mushroom",
    category: "Vegetarian Pizzas",
    description:
      "Wild mushrooms, truffle cream, fresh thyme, mozzarella, and a generous finish of parmesan.",
    price: 18,
    location: "Riverside · Market Street",
    images: [
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "smoky-meat-feast",
    vendorId: "seed-vendor-aurora",
    itemName: "Smoky Meat Feast",
    category: "Meat Lovers",
    description:
      "Pepperoni, Italian sausage, smoky bacon, mozzarella, and slow-simmered tomato sauce.",
    price: 19.5,
    location: "Downtown · 5th Avenue",
    images: [
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "bbq-chicken-stack",
    vendorId: "seed-vendor-fire",
    itemName: "BBQ Chicken Stack",
    category: "Meat Lovers",
    description:
      "Grilled chicken, smoky barbecue sauce, red onion, sweetcorn, and melted smoked cheddar.",
    price: 18.5,
    location: "Midtown · Union Square",
    images: [
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "hot-honey-prosciutto",
    vendorId: "seed-vendor-nonna",
    itemName: "Hot Honey Prosciutto",
    category: "Specialty/Gourmet Pizzas",
    description:
      "Thinly sliced prosciutto, hot honey, peppery arugula, mozzarella, and shaved parmesan.",
    price: 21,
    location: "Riverside · Market Street",
    images: [
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "burrata-pesto",
    vendorId: "seed-vendor-aurora",
    itemName: "Burrata & Pesto",
    category: "Specialty/Gourmet Pizzas",
    description:
      "Creamy burrata, basil pesto, heirloom tomatoes, toasted pine nuts, and a drizzle of olive oil.",
    price: 20,
    location: "Downtown · 5th Avenue",
    images: [
      "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "garlic-knots",
    vendorId: "seed-vendor-aurora",
    itemName: "Garlic Knots",
    category: "Sides and Appetizers",
    description:
      "Hand-tied dough knots brushed with garlic butter, parsley, and a pinch of flaky sea salt.",
    price: 7,
    location: "Downtown · 5th Avenue",
    images: [
      "https://images.unsplash.com/photo-1552539618-7eec9b4d1796?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "crispy-loaded-fries",
    vendorId: "seed-vendor-fire",
    itemName: "Crispy Loaded Fries",
    category: "Sides and Appetizers",
    description:
      "Skin-on fries piled with mozzarella, pepperoni, basil, and a spicy aioli drizzle.",
    price: 8,
    location: "Midtown · Union Square",
    images: [
      "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "tiramisu-slice",
    vendorId: "seed-vendor-nonna",
    itemName: "Tiramisu Slice",
    category: "Beverages and Desserts",
    description:
      "Espresso-soaked ladyfingers layered with mascarpone cream and finished with cocoa dust.",
    price: 6.5,
    location: "Riverside · Market Street",
    images: [
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    seedKey: "blood-orange-soda",
    vendorId: "seed-vendor-fire",
    itemName: "Blood Orange Soda",
    category: "Beverages and Desserts",
    description:
      "House-made blood orange soda with a hint of rosemary and lime. Served ice cold.",
    price: 4,
    location: "Midtown · Union Square",
    images: [
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];

const client = new MongoClient(uri);

try {
  await client.connect();
  const database = client.db(databaseName);
  const now = Date.now();

  await database.collection("user").bulkWrite(
    vendors.map((vendor) => ({
      updateOne: {
        filter: { _id: vendor._id },
        update: {
          $set: {
            name: vendor.name,
            email: vendor.email,
            emailVerified: true,
            image: null,
            role: "vendor",
            businessName: vendor.businessName,
            isBlocked: false,
            subscriptionPlan: "premium",
            subscriptionExpiresAt: null,
            updatedAt: new Date(now),
          },
          $setOnInsert: {
            createdAt: new Date(now),
          },
        },
        upsert: true,
      },
    })),
  );

  await database.collection("menuItems").bulkWrite(
    menuItems.map((item, index) => ({
      updateOne: {
        filter: { seedKey: item.seedKey },
        update: {
          $set: {
            vendorId: item.vendorId,
            itemName: item.itemName,
            category: item.category,
            description: item.description,
            price: item.price,
            location: item.location,
            images: item.images,
            status: "approved",
            isAvailable: true,
            updatedAt: new Date(now),
          },
          $setOnInsert: {
            createdAt: new Date(now - index * 60_000),
          },
        },
        upsert: true,
      },
    })),
  );

  console.log(`Seeded ${vendors.length} demo vendors and ${menuItems.length} approved menu items in "${databaseName}".`);
} finally {
  await client.close();
}
