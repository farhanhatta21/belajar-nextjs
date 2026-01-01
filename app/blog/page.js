"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=12");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">📝 Blog Posts</h1>
        <p className="text-white/60 mb-8">
          Klik post untuk lihat detail (Dynamic Route)
        </p>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}  // ← Dynamic URL!
                className="group bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-purple-400/50 transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {post.id}
                  </span>
                  <span className="text-purple-300 text-sm">Post #{post.id}</span>
                </div>
                <h2 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-white/60 text-sm line-clamp-3">
                  {post.body}
                </p>
                <div className="mt-4 text-purple-400 text-sm flex items-center gap-1">
                  Baca selengkapnya →
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Code Explanation */}
        <div className="mt-8 bg-black/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-yellow-400 mb-3">💡 Dynamic Route:</h3>
          <pre className="text-sm text-white/80 overflow-x-auto">
{`// Link ke halaman dinamis
<Link href={\`/blog/\${post.id}\`}>

// Struktur folder:
app/blog/[id]/page.js
       ↑
  [id] = parameter dinamis`}
          </pre>
        </div>
      </div>
    </div>
  );
}
