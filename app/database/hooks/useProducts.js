"use client";

import { useState, useEffect } from "react";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [dbStatus, setDbStatus] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    testConnection();
    fetchProducts();
  }, []);

  const testConnection = async () => {
    try {
      const res = await fetch("/api/test-db");
      const data = await res.json();
      setDbStatus(data);
    } catch (err) {
      setDbStatus({ success: false, message: err.message });
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/products");
      const data = await res.json();
      if (data.success) setProducts(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (formData) => {
    try {
      setIsAdding(true);
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: data.message });
        await fetchProducts(); // Tunggu refresh data
        return true;
      }
      setMessage({ type: "error", text: data.error });
      return false;
    } catch (err) {
      setMessage({ type: "error", text: err.message });
      return false;
    } finally {
      setIsAdding(false);
    }
  };

  const updateProduct = async (editData) => {
    try {
      setIsUpdating(true);
      const res = await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: data.message });
        await fetchProducts(); // Tunggu refresh data
        return true;
      }
      setMessage({ type: "error", text: data.error });
      return false;
    } catch (err) {
      setMessage({ type: "error", text: err.message });
      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      setIsDeleting(id); // Simpan ID yang sedang dadelete
      const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: data.message });
        await fetchProducts();
        return true;
      }
      return false;
    } catch (err) {
      setMessage({ type: "error", text: err.message });
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  return {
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
    deleteProduct,
    refresh: fetchProducts
  };
}

