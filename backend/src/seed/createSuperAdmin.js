
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { db } from '../prisma/db.ts';

async function createSuperAdmin() {
  try {
    const name = 'Super Admin';
    const email = 'admin@restaurantchain.com';
    const password = 'admin12345';

    // Check whether the account already exists
    const existingUser = await db.orm.public.User.first({
      email
    });

    if (existingUser) {
      console.log('Super Admin account already exists.');
      return;
    }

    // Hash the password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create Super Admin account
    const admin = await db.orm.public.User.create({
      name,
      email,
      passwordHash,
      role: 'SUPER_ADMIN',
      branchId: null,
      isActive: true,
      updatedAt: new Date()
    });

    console.log('Super Admin created successfully!');
    console.log('Email:', admin.email);
    console.log('Change the temporary password after your first login.');

  } catch (error) {
    console.error('Error creating Super Admin:', error);
}
}
createSuperAdmin();
