import { testConnection } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET /api/test-db - Test koneksi database
export async function GET() {
  const result = await testConnection();
  
  return NextResponse.json(result);
}
