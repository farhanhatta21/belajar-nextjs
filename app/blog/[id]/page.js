"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function BlogPost() {
  // useParams() untuk ambil parameter dari URL
  const params = useParams();
  const { id } = params;  // ← Ambil [id] dari URL

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        // Fetch post berdasarkan ID dari URL
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);  // ← Fetch ulang kalau ID berubah

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900 flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900 flex items-center justify-center">
        <div className="text-white text-xl">Post tidak ditemukan</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition-colors mb-8"
        >
          ← Kembali ke Blog
        </Link>

        {/* Post Content */}
        <article className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
              {id}
            </span>
            <div>
              <span className="text-purple-300">Post #{id}</span>
              <p className="text-white/50 text-sm">URL: /blog/{id}</p>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-white mb-6 capitalize">
            {post.title}
          </h1>

          <p className="text-white/80 leading-relaxed text-lg">
            {post.body}
          </p>

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
            {parseInt(id) > 1 && (
              <Link
                href={`/blog/${parseInt(id) - 2}`}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors"
              >
                ← Post #{parseInt(id) - 2}
              </Link>
            )}
            <Link
              href={`/blog/${parseInt(id) + 2}`}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors ml-auto"
            >
              Post #{parseInt(id) + 2} →
            </Link>
          </div>
        </article>

        {/* Code Explanation */}
        <div className="mt-8 bg-black/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-yellow-400 mb-3">💡 Cara Ambil Parameter:</h3>
          <pre className="text-sm text-white/80 overflow-x-auto">
{`// app/blog/[id]/page.js
import { useParams } from "next/navigation";

const params = useParams();
const { id } = params;  // id = "${id}"

// URL: /blog/${id}
// params.id = "${id}"`}
          </pre>
        </div>
      </div>
    </div>
  );
}
