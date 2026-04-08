/**
 * Create Custom Admin Account Script
 * 
 * This script prompts you to enter custom admin details
 * Run: node scripts/create-custom-admin.js
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const readline = require('readline');
require('dotenv').config({ path: '.env.local' });

// MongoDB URI from environment
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ek-platform';

// User Schema
const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['client', 'advocate', 'admin'], default: 'client' },
    location: { type: String, default: '' },
    verified: { type: Boolean, default: false },
    approved: { type: Boolean, default: false },
    specialization: { type: [String], default: [] },
    experience: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    phone: { type: String, default: '' },
    avatar: { type: String, default: '' },
    bio: { type: String, default: '' },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', UserSchema);

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function createCustomAdmin() {
  try {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔧 Create Custom Admin Account');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    // Get admin details from user
    const name = await question('👤 Enter admin name: ');
    const email = await question('📧 Enter admin email: ');
    const password = await question('🔑 Enter admin password (min 6 chars): ');
    const location = await question('📍 Enter location (optional): ');

    // Validate inputs
    if (!name || !email || !password) {
      console.log('❌ Name, email, and password are required!');
      rl.close();
      process.exit(1);
    }

    if (password.length < 6) {
      console.log('❌ Password must be at least 6 characters!');
      rl.close();
      process.exit(1);
    }

    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('⚠️  User with this email already exists!');
      console.log('📧 Email:', existingUser.email);
      console.log('🎭 Role:', existingUser.role);
      rl.close();
      await mongoose.disconnect();
      process.exit(1);
    }

    // Hash password
    console.log('🔐 Hashing password...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create admin
    console.log('👤 Creating admin account...');
    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'admin',
      location: location || '',
      verified: true,
      approved: true,
    });

    console.log('✅ Admin account created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👤 Name:', name);
    console.log('📧 Email:', email);
    console.log('🔑 Password:', password);
    console.log('📍 Location:', location || 'Not set');
    console.log('🎭 Role: admin');
    console.log('✅ Verified: true');
    console.log('✅ Approved: true');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🚀 Login at: http://localhost:3000/auth/signin?role=admin');

    rl.close();
    await mongoose.disconnect();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    rl.close();
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the script
createCustomAdmin();
