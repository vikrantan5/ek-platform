import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/dbConnect';
import User from '../../../../models/User';

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { name, email, password, role, location, phone } = body;

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Please provide name, email, and password' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Create user
    const userData = {
      name,
      email,
      password,
      role: role || 'client',
      location: location || '',
      phone: phone || '',
    };

    // For clients, auto-approve and verify
    if (!role || role === 'client') {
      userData.verified = true;
      userData.approved = true;
    }

    // For advocates, set as not approved (needs admin approval)
    if (role === 'advocate') {
      userData.verified = false;
      userData.approved = false;
    }

    const user = await User.create(userData);

    return NextResponse.json(
      {
        success: true,
        message:
          role === 'advocate'
            ? 'Registration successful! Your account is pending admin approval.'
            : 'Registration successful! You can now login.',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          approved: user.approved,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}
