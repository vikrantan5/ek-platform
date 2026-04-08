import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/dbConnect';
import User from '../../../../models/User';
import bcrypt from 'bcryptjs';

// Seed admin and test users
export async function POST(request) {
  try {
    await dbConnect();

    const { secret } = await request.json();

    // Simple security check
    if (secret !== 'seed-ek-platform-2025') {
      return NextResponse.json(
        { error: 'Invalid secret' },
        { status: 403 }
      );
    }

    // Check if admin already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      return NextResponse.json(
        { message: 'Admin already exists' },
        { status: 200 }
      );
    }

    const users = [
      {
        name: 'Admin User',
        email: 'admin@ekplatform.com',
        password: 'Admin@123',
        role: 'admin',
        verified: true,
        approved: true,
        location: 'Mumbai',
      },
      {
        name: 'Test Client',
        email: 'client@test.com',
        password: 'Client@123',
        role: 'client',
        verified: true,
        approved: true,
        location: 'Delhi',
        phone: '+91 9876543210',
      },
      {
        name: 'Test Advocate',
        email: 'advocate@test.com',
        password: 'Advocate@123',
        role: 'advocate',
        verified: true,
        approved: true,
        location: 'Bangalore',
        phone: '+91 9876543211',
        specialization: ['Domestic Violence', 'Alimony', 'Property Law'],
        experience: 5,
        rating: 4.5,
        bio: 'Experienced advocate specializing in family law and property disputes.',
      },
    ];

    const createdUsers = await User.insertMany(users);

    return NextResponse.json(
      {
        success: true,
        message: 'Test users created successfully',
        users: createdUsers.map((u) => ({
          email: u.email,
          role: u.role,
          approved: u.approved,
        })),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: error.message || 'Seeding failed' },
      { status: 500 }
    );
  }
}
