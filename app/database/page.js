"use client";

import { useState } from "react";
// Import Custom Hook (Logika/Controller)
import useProducts from "./hooks/useProducts";
// Import Komponen (Tampilan/View)
import ProductTable from "./components/ProductTable";
import AddProductModal from "./components/AddProductModal";
import EditProductModal from "./components/EditProductModal";

export default function DatabaseDemo() {
  // Semua logika data dipindah ke hook ini
  const { 
    products, 
    loading, 
    isAdding, 
    isUpdating, 
    isDeleting, 
    dbStatus, 
    message, 
    setMessage, 
    addProduct, 
    updateProduct, 
    deleteProduct 
  } = useProducts();



  // State UI (hanya untuk kontrol modal)
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // --- HANDLERS ---

  const handleAdd = async (data) => {
    const success = await addProduct(data);
    if (success) setShowAddModal(false);
  };

  const handleUpdate = async (data) => {
    const success = await updateProduct(data);
    if (success) setShowEditModal(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus produk ini?")) {
      await deleteProduct(id);
    }
  };

  const openEdit = (product) => {
    setSelectedProduct(product);
    setShowEditModal(true);
  };

  // --- RENDER (Bersih & Rapi!) ---

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Katalog Produk</h1>
            <p className="text-emerald-300/60 mt-1 font-medium">Clean Architecture: Components & Custom Hooks</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-2xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 flex items-center gap-2"
          >
            <span className="text-xl">+</span> Tambah Baru
          </button>
        </header>

        {/* Database Status Alert */}
        <div className={`mb-8 p-5 rounded-2xl border flex items-center justify-between backdrop-blur-md transition-all ${
          dbStatus?.success 
            ? "bg-green-500/10 border-green-500/20 text-green-300" 
            : "bg-red-500/10 border-red-500/20 text-red-300"
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full ${dbStatus?.success ? "bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]" : "bg-red-400"}`}></div>
            <span className="text-sm font-semibold tracking-wide uppercase">{dbStatus?.message || "Mengecek Database..."}</span>
          </div>
          
          {message && (
            <div className={`text-sm font-bold px-6 py-2 rounded-full animate-bounce shadow-lg ${
              message.type === "success" ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
            }`}>
              {message.text}
            </div>
          )}
        </div>

        {/* Product Table View */}
        <ProductTable 
          products={products} 
          loading={loading} 
          isDeleting={isDeleting}
          onEdit={openEdit}
          onDelete={handleDelete}
        />


        {/* Info Box (Ala Laravel Documentation Styling) */}
        <div className="mt-12 p-8 bg-black/30 rounded-3xl border border-white/5">
          <h3 className="text-yellow-400 font-bold mb-4 flex items-center gap-2">
            📂 Struktur Folder "Clean Code":
          </h3>
          <div className="grid md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-2">
              <p className="text-white/40 font-mono">app/database/</p>
              <ul className="list-disc list-inside text-white/70 space-y-1 ml-4 border-l border-white/10 pl-4">
                <li><span className="text-emerald-400">page.js</span> - View & Orchestrator</li>
                <li><span className="text-emerald-400">hooks/useProducts.js</span> - Business Logic (Controller)</li>
                <li><span className="text-emerald-400">components/</span> - UI Parts (Blade Partials)</li>
              </ul>
            </div>
            <div className="text-white/50 italic flex items-end">
              "Kini kodenya sudah dipisah berdasarkan fungsinya, tdk lagi menumpuk di satu file. Mirip konsep MVC di Laravel."
            </div>
          </div>
        </div>

      </div>

      {/* Modals */}
      <AddProductModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        onSubmit={handleAdd}
        isLoading={isAdding}
      />


      <EditProductModal 
        isOpen={showEditModal} 
        onClose={() => setShowEditModal(false)} 
        product={selectedProduct}
        onUpdate={handleUpdate}
        isLoading={isUpdating}
      />


    </div>
  );
}
