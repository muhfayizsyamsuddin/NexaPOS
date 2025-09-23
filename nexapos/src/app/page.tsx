"use client";

import Link from "next/link";

export default function Home() {
  // Data dummy untuk demo
  const todayStats = {
    transactions: 127,
    revenue: 8500000,
    itemsSold: 432,
    customers: 89
  };

  const lowStockProducts = [
    { name: "Kopi Arabica", stock: 5, category: "Minuman" },
    { name: "Roti Bakar", stock: 8, category: "Makanan" },
    { name: "Susu UHT", stock: 12, category: "Minuman" },
    { name: "Snack Keripik", stock: 3, category: "Snack" }
  ];

  const recentTransactions = [
    { id: "TRX-001", customer: "Ahmad Rizki", total: 45000, time: "14:30" },
    { id: "TRX-002", customer: "Siti Nurhaliza", total: 78500, time: "14:15" },
    { id: "TRX-003", customer: "Budi Santoso", total: 125000, time: "13:45" },
    { id: "TRX-004", customer: "Maya Sari", total: 67000, time: "13:20" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Selamat datang di NexaPOS - Ringkasan aktivitas toko hari ini
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Transaksi */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">🛒</span>
                </div>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    Total Transaksi
                  </dt>
                  <dd className="text-2xl font-bold text-gray-900 dark:text-white">
                    {todayStats.transactions}
                  </dd>
                </dl>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Transaksi hari ini
            </p>
          </div>

          {/* Total Omzet */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">💰</span>
                </div>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    Total Omzet
                  </dt>
                  <dd className="text-2xl font-bold text-gray-900 dark:text-white">
                    Rp {todayStats.revenue.toLocaleString('id-ID')}
                  </dd>
                </dl>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Penjualan hari ini
            </p>
          </div>

          {/* Produk Terjual */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">📦</span>
                </div>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    Produk Terjual
                  </dt>
                  <dd className="text-2xl font-bold text-gray-900 dark:text-white">
                    {todayStats.itemsSold}
                  </dd>
                </dl>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Item terjual hari ini
            </p>
          </div>

          {/* Total Pelanggan */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">👥</span>
                </div>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    Pelanggan
                  </dt>
                  <dd className="text-2xl font-bold text-gray-900 dark:text-white">
                    {todayStats.customers}
                  </dd>
                </dl>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Pelanggan hari ini
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Grafik Penjualan */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Grafik Penjualan Minggu Ini
              </h2>
              <Link 
                href="/laporan"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 text-sm font-medium"
              >
                Lihat Detail →
              </Link>
            </div>
            <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-center">
                <div className="text-gray-400 text-4xl mb-2">📊</div>
                <p className="text-gray-500 dark:text-gray-400">
                  Chart akan ditampilkan di sini
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  (Integration dengan Chart.js/Recharts)
                </p>
              </div>
            </div>
          </div>

          {/* Transaksi Terbaru */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Transaksi Terbaru
              </h2>
              <Link 
                href="/transaksi"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 text-sm font-medium"
              >
                Lihat Semua →
              </Link>
            </div>
            <div className="space-y-3">
              {recentTransactions.map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {transaction.id}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {transaction.customer}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Rp {transaction.total.toLocaleString('id-ID')}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {transaction.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stok Produk Menipis & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Stok Menipis */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Stok Produk Menipis
              </h2>
              <Link 
                href="/produk"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 text-sm font-medium"
              >
                Kelola Produk →
              </Link>
            </div>
            <div className="space-y-3">
              {lowStockProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {product.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {product.category}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                      {product.stock} pcs
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Aksi Cepat
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/transaksi/baru"
                className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
              >
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white text-lg">🛒</span>
                </div>
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                  Transaksi Baru
                </span>
              </Link>
              
              <Link
                href="/produk/tambah"
                className="flex flex-col items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
              >
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white text-lg">📦</span>
                </div>
                <span className="text-sm font-medium text-green-700 dark:text-green-300">
                  Tambah Produk
                </span>
              </Link>
              
              <Link
                href="/laporan"
                className="flex flex-col items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
              >
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white text-lg">📊</span>
                </div>
                <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                  Lihat Laporan
                </span>
              </Link>
              
              <Link
                href="/user"
                className="flex flex-col items-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors"
              >
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white text-lg">👥</span>
                </div>
                <span className="text-sm font-medium text-yellow-700 dark:text-yellow-300">
                  Kelola User
                </span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
