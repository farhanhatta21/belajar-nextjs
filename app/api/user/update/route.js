import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

// PUT /api/user/update - Update user profile
export async function PUT(request) {
  try {
    // 1. Check authentication
    const user = await getAuthUser(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 2. Get data from request
    const body = await request.json();
    const { name, email, avatar } = body;

    // 3. Build update query dynamically
    const updates = [];
    const params = [];

    if (name) {
      updates.push('name = ?');
      params.push(name);
    }

    if (email) {
      updates.push('email = ?');
      params.push(email);
    }

    if (avatar) {
      updates.push('avatar = ?');
      params.push(avatar);
    }

    if (updates.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Tidak ada data yang diupdate' },
        { status: 400 }
      );
    }

    // Add user ID to params
    params.push(user.id);

    // 4. Update database
    await query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    // 5. Get updated user data
    const updatedUser = await query(
      'SELECT id, name, email, avatar FROM users WHERE id = ?',
      [user.id]
    );

    return NextResponse.json({
      success: true,
      message: 'Profile berhasil diupdate',
      user: updatedUser[0],
    });

  } catch (error) {
    console.error('Update user error:', error);
    return NextResponse.json(
      { success: false, error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
