import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET /api/products - Ambil semua produk
export async function GET() {
  try {
    const products = await query('SELECT * FROM products ORDER BY id DESC');
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST /api/products - Tambah produk baru
export async function POST(request) {
  try {
    const body = await request.json();
    const { nama, harga, stok } = body;
    
    const result = await query(
      'INSERT INTO products (nama, harga, stok) VALUES (?, ?, ?)',
      [nama, harga, stok]
    );
    
    return NextResponse.json({ 
      success: true, 
      message: 'Produk berhasil ditambahkan',
      id: result.insertId 
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE /api/products - Hapus produk berdasarkan ID
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');  // Ambil ID dari query string ?id=1
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID tidak ditemukan' }, { status: 400 });
    }
    
    await query('DELETE FROM products WHERE id = ?', [id]);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Produk berhasil dihapus' 
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT /api/products - Update produk berdasarkan ID
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, nama, harga, stok } = body;
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID tidak ditemukan' }, { status: 400 });
    }
    
    await query(
      'UPDATE products SET nama = ?, harga = ?, stok = ? WHERE id = ?',
      [nama, harga, stok, id]
    );
    
    return NextResponse.json({ 
      success: true, 
      message: 'Produk berhasil diupdate' 
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
