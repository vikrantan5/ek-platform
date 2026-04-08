/**
 * Create Admin Account Script
 * 
 * This script creates an admin account in the MongoDB database
 * Run: node scripts/create-admin.js
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

// MongoDB URI from environment
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ek-platform';

// User Schema (same as in models/User.js)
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

// Admin details - CHANGE THESE AS NEEDED
const adminData = {
  name: 'Admin User',
  email: 'admin@ekplatform.com',
  password: 'Admin@123',
  role: 'admin',
  location: 'Mumbai',
  verified: true,
  approved: true,
};

async function createAdmin() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminData.email });
    if (existingAdmin) {
      console.log('⚠️  Admin account already exists!');
      console.log('📧 Email:', existingAdmin.email);
      console.log('👤 Name:', existingAdmin.name);
      console.log('🎭 Role:', existingAdmin.role);
      
      // Ask if you want to update password
      console.log('💡 To update password, delete the existing admin first');
      await mongoose.disconnect();
      process.exit(0);
    }

    // Hash password
    console.log('🔐 Hashing password...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminData.password, salt);

    // Create admin
    console.log('👤 Creating admin account...');
    const admin = await User.create({
      ...adminData,
      password: hashedPassword,
    });

    console.log('✅ Admin account created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📧 Email:', adminData.email);
    console.log('🔑 Password:', adminData.password);
    console.log('🎭 Role:', adminData.role);
    console.log('✅ Verified:', adminData.verified);
    console.log('✅ Approved:', adminData.approved);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🚀 You can now login at: http://localhost:3000/auth/signin?role=admin');

    await mongoose.disconnect();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the script
createAdmin();
