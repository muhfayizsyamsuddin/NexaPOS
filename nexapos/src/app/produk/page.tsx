"use client";

import Link from "next/link";
import { useState } from "react";

export default function Produk() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Data dummy produk
  const products = [
    {
      id: 1,
      name: "Kopi Arabica Premium",
      category: "Minuman",
      price: 25000,
      stock: 50,
      sku: "KAP001",
      image: "/placeholder-product.jpg"
    },
    {
      id: 2,
      name: "Roti Bakar Special",
      category: "Makanan",
      price: 15000,
      stock: 8,
      sku: "RBS001",
      image: "/placeholder-product.jpg"
    },
    {
      id: 3,
      name: "Susu UHT 1L",
      category: "Minuman",
      price: 12000,
      stock: 12,
      sku: "SUH001",
      image: "/placeholder-product.jpg"
    },
    {
      id: 4,
      name: "Snack Keripik Pedas",
      category: "Snack",
      price: 8000,
      stock: 3,
      sku: "SKP001",
      image: "/placeholder-product.jpg"
    },
    {
      id: 5,
      name: "Es Teh Manis",
      category: "Minuman",
      price: 5000,
      stock: 25,
      sku: "ETM001",
      image: "/placeholder-product.jpg"
    },
    {
      id: 6,
      name: "Nasi Goreng",
      category: "Makanan",
      price: 18000,
      stock: 15,
      sku: "NGO001",
      image: "/placeholder-product.jpg"
    }
  ];

  const categories = ["all", "Minuman", "Makanan", "Snack"];

  // Filter produk berdasarkan search dan kategori
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Manajemen Produk
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Kelola semua produk toko Anda
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Link
                href="/produk/tambah"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <span className="mr-2">➕</span>
                Tambah Produk
              </Link>
            </div>
          </div>
        </div>

        {/* Filter & Search */}
        <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Cari Produk
              </label>
              <input
                type="text"
                id="search"
                placeholder="Nama produk atau SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Kategori
              </label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "all" ? "Semua Kategori" : category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-4 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <span>
              Menampilkan {filteredProducts.length} dari {products.length} produk
            </span>
            <span>
              Total stok: {products.reduce((sum, product) => sum + product.stock, 0)} item
            </span>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Product Image */}
              <div className="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <span className="text-4xl">📦</span>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                    {product.name}
                  </h3>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.stock <= 10
                        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        : product.stock <= 20
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}
                  >
                    {product.stock} pcs
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    SKU: {product.sku}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Kategori: {product.category}
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    Rp {product.price.toLocaleString('id-ID')}
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-4 flex space-x-2">
                  <Link
                    href={`/produk/edit/${product.id}`}
                    className="flex-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-center"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => {
                      if (confirm(`Hapus produk ${product.name}?`)) {
                        console.log('Hapus produk:', product.id);
                        // TODO: Implement delete functionality
                      }
                    }}
                    className="flex-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 px-3 py-2 rounded-md text-sm font-medium hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📦</div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Tidak ada produk ditemukan
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Coba ubah kata kunci pencarian atau filter kategori
            </p>
            <Link
              href="/produk/tambah"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              <span className="mr-2">➕</span>
              Tambah Produk Pertama
            </Link>
          </div>
        )}

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">📊</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total Produk
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {products.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">⚠️</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Stok Menipis
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {products.filter(p => p.stock <= 10).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">🏷️</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Kategori
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {categories.length - 1}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}