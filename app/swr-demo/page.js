"use client";

import useSWR from 'swr';
import { fetcher } from '@/lib/fetcher';
import Link from 'next/link';

export default function SWRDemo() {
  // Contoh 1: Fetch products dengan SWR
  const { data: response, error, isLoading } = useSWR('/api/products', fetcher);
  
  // Extract products dari response
  const products = response?.data || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-black">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-teal-300 hover:text-teal-200 mb-4 inline-block"
          >
            ← Kembali ke Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">
            🚀 SWR Demo
          </h1>
          <p className="text-teal-300">
            Data fetching dengan auto caching & revalidation
          </p>
        </div>

        {/* Penjelasan */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-4">
            Apa itu SWR?
          </h2>
          <div className="text-white/80 space-y-2">
            <p>
              <strong className="text-teal-300">SWR</strong> = Stale-While-Revalidate
            </p>
            <p>
              Library untuk data fetching yang:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>✅ Auto caching - Data disimpan otomatis</li>
              <li>✅ Auto revalidation - Refresh data otomatis</li>
              <li>✅ Loading & error states - Built-in</li>
              <li>✅ Focus revalidation - Refresh saat window focus</li>
              <li>✅ Network revalidation - Refresh saat online lagi</li>
            </ul>
          </div>
        </div>

        {/* Products List */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6">
            📦 Products (Fetched with SWR)
          </h2>

          {/* Loading State */}
          {isLoading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
              <p className="text-white/70 mt-4">Loading products...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-6 py-4 rounded-lg">
              <p className="font-semibold">❌ Error loading products</p>
              <p className="text-sm mt-1">{error.message}</p>
            </div>
          )}

          {/* Success State */}
          {products && !error && (
            <div className="space-y-4">
              {products.length === 0 ? (
                <p className="text-white/70 text-center py-8">
                  Belum ada products
                </p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
                    >
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {product.name}
                      </h3>
                      <p className="text-teal-300 font-bold text-xl mb-2">
                        Rp {Number(product.price).toLocaleString('id-ID')}
                      </p>
                      <p className="text-white/60 text-sm">
                        Stock: {product.stock}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Code Example */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mt-8 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-4">
            💻 Kode yang Digunakan
          </h2>
          <pre className="bg-black/50 text-teal-300 p-4 rounded-lg overflow-x-auto text-sm">
{`import useSWR from 'swr';
import { fetcher } from '@/lib/fetcher';

// Hanya 1 baris untuk fetch data!
const { data, error, isLoading } = useSWR('/api/products', fetcher);

// Auto caching, auto revalidation, loading & error states!`}
          </pre>
        </div>

        {/* Comparison */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mt-8 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-4">
            📊 Perbandingan: Manual vs SWR
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Manual */}
            <div>
              <h3 className="text-teal-300 font-semibold mb-3">
                ❌ Manual Fetch (Sebelum)
              </h3>
              <pre className="bg-black/50 text-white/80 p-4 rounded-lg text-xs overflow-x-auto">
{`const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  fetch('/api/products')
    .then(res => res.json())
    .then(data => setData(data))
    .catch(err => setError(err))
    .finally(() => setLoading(false));
}, []);

// 15+ baris kode!`}
              </pre>
            </div>

            {/* SWR */}
            <div>
              <h3 className="text-teal-300 font-semibold mb-3">
                ✅ SWR (Sekarang)
              </h3>
              <pre className="bg-black/50 text-white/80 p-4 rounded-lg text-xs overflow-x-auto">
{`const { data, error, isLoading } = 
  useSWR('/api/products', fetcher);

// SELESAI! Hanya 1 baris!
// + Auto caching
// + Auto revalidation
// + Focus revalidation
// + Network revalidation`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
