import { clearAuthCookie } from '@/lib/auth';
import { NextResponse } from 'next/server';

// POST /api/auth/logout - Logout user
export async function POST() {
  try {
    // Clear auth cookie
    await clearAuthCookie();
    
    return NextResponse.json({
      success: true,
      message: 'Logout berhasil',
    });
    
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
