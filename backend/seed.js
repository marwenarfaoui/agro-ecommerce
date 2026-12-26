const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./src/models/Product');
const User = require('./src/models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const sampleProducts = [
  {
    name: 'Fresh Tomatoes',
    category: 'légumes',
    price: 3.50,
    unit: 'kg',
    stock: 50,
    description: 'Ripe and juicy tomatoes from local farms',
    imageUrl: 'https://images.unsplash.com/photo-1546470427-e26264be0b0d?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Organic Lettuce',
    category: 'légumes',
    price: 2.00,
    unit: 'pièce',
    stock: 30,
    description: 'Fresh organic lettuce, perfect for salads',
    imageUrl: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Red Apples',
    category: 'fruits',
    price: 4.50,
    unit: 'kg',
    stock: 60,
    description: 'Crisp and sweet red apples',
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Fresh Oranges',
    category: 'fruits',
    price: 3.80,
    unit: 'kg',
    stock: 40,
    description: 'Vitamin C rich oranges',
    imageUrl: 'https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Wheat Flour',
    category: 'céréales',
    price: 2.50,
    unit: 'kg',
    stock: 100,
    description: 'Premium whole wheat flour',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Fresh Milk',
    category: 'produits_laitiers',
    price: 1.50,
    unit: 'litre',
    stock: 80,
    description: 'Fresh pasteurized milk',
    imageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Free Range Chicken',
    category: 'viandes',
    price: 8.99,
    unit: 'kg',
    stock: 25,
    description: 'Fresh free-range chicken breast',
    imageUrl: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Fresh Carrots',
    category: 'légumes',
    price: 1.99,
    unit: 'kg',
    stock: 45,
    description: 'Sweet and crunchy carrots',
    imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Bananas',
    category: 'fruits',
    price: 2.50,
    unit: 'kg',
    stock: 70,
    description: 'Fresh yellow bananas',
    imageUrl: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Fresh Broccoli',
    category: 'légumes',
    price: 3.20,
    unit: 'pièce',
    stock: 20,
    description: 'Nutritious fresh broccoli',
    imageUrl: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=800&q=80'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');

    // Insert sample products
    const result = await Product.insertMany(sampleProducts);
    console.log(`✅ Added ${result.length} products to database`);

    console.log('\nSample products:');
    result.forEach(p => {
      console.log(`- ${p.name} (${p.category}) - ${p.price}€/${p.unit}`);
    });

    // Ensure an admin user exists
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@local.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const adminUser = new User({ name: 'Admin', email: adminEmail, password: adminPassword, role: 'admin' });
      await adminUser.save();
      console.log(`✅ Created admin user: ${adminEmail} (password: ${adminPassword})`);
    } else {
      existingAdmin.password = adminPassword;
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log(`✅ Updated admin user password: ${adminEmail}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
