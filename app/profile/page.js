"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/auth/me");
      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        if (data.user.avatar) {
          setPreview(data.user.avatar);
        }
      } else {
        router.push("/login");
      }
    } catch (error) {
      console.error("Auth check error:", error);
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("File harus berupa gambar");
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Ukuran file maksimal 5MB");
      return;
    }

    setSelectedFile(file);
    setError("");

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Pilih file terlebih dahulu");
      return;
    }

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      // 1. Upload file
      const formData = new FormData();
      formData.append("file", selectedFile);

      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadResponse.json();

      if (!uploadData.success) {
        setError(uploadData.error);
        setUploading(false);
        return;
      }

      // 2. Update user avatar in database
      const updateResponse = await fetch("/api/user/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          avatar: uploadData.url,
        }),
      });

      const updateData = await updateResponse.json();

      if (updateData.success) {
        setSuccess("Avatar berhasil diupdate!");
        setUser(updateData.user);
        setSelectedFile(null);
      } else {
        setError(updateData.error);
      }
    } catch (err) {
      setError("Terjadi kesalahan saat upload");
    } finally {
      setUploading(false);
    }
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setPreview(user?.avatar || null);
    setError("");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-purple-300 hover:text-purple-200 mb-4 inline-block"
          >
            ← Kembali ke Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-white">Profile Settings</h1>
          <p className="text-purple-300">Update foto profil Anda</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-2xl border border-white/20 shadow-2xl">
          {/* Avatar Section */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Foto Profil</h2>

            {/* Avatar Preview */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                {preview ? (
                  <img
                    src={preview}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-5xl">👤</span>
                )}
              </div>
              <p className="text-white/70 text-sm">
                {selectedFile ? selectedFile.name : "Belum ada file dipilih"}
              </p>
            </div>

            {/* Error & Success Messages */}
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-500/20 border border-green-500/50 text-green-200 px-4 py-3 rounded-lg mb-4">
                {success}
              </div>
            )}

            {/* File Input */}
            <div className="mb-4">
              <label className="block text-white mb-2 text-sm font-medium">
                Pilih Gambar
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-500 file:text-white hover:file:bg-purple-600 file:cursor-pointer"
              />
              <p className="text-white/50 text-xs mt-2">
                Format: JPG, PNG, GIF, WEBP. Maksimal 5MB.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleUpload}
                disabled={!selectedFile || uploading}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? "Uploading..." : "Upload Avatar"}
              </button>

              {selectedFile && (
                <button
                  onClick={handleCancel}
                  disabled={uploading}
                  className="px-6 bg-white/10 text-white font-semibold py-3 rounded-lg hover:bg-white/20 transition-all disabled:opacity-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          {/* User Info */}
          <div className="border-t border-white/20 pt-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Informasi Akun
            </h2>
            <div className="space-y-3">
              <div>
                <span className="text-purple-300 text-sm">Nama:</span>
                <p className="text-white font-semibold">{user?.name}</p>
              </div>
              <div>
                <span className="text-purple-300 text-sm">Email:</span>
                <p className="text-white font-semibold">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
