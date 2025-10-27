import Link from "next/link";
import React from "react";

const AdminDashboard = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100 px-4 py-6 md:px-10 md:py-8 gap-6">
    
      <div className="w-full md:w-64 bg-white shadow-lg rounded-2xl p-5 md:p-6">
        <h2 className="text-lg md:text-xl font-semibold mb-5 text-gray-800 border-b pb-3">
          All Menus
        </h2>

        <nav className="flex md:flex-col gap-3 md:gap-4 text-gray-700 font-medium">
          <Link
            href="/admin/dashboard"
            className="hover:bg-indigo-50 hover:text-indigo-600 px-4 py-2 rounded-lg transition-colors duration-200"
          >
            Dashboard
          </Link>

          <Link
            href="/admin/dashboard/add-movie"
            className="hover:bg-indigo-50 hover:text-indigo-600 px-4 py-2 rounded-lg transition-colors duration-200"
          >
            Add Movie
          </Link>

          <Link
            href="/admin/dashboard/all-movies"
            className="hover:bg-indigo-50 hover:text-indigo-600 px-4 py-2 rounded-lg transition-colors duration-200"
          >
            All Movies
          </Link>
        </nav>
      </div>

     
      <div className="flex-1 bg-white shadow-lg rounded-2xl p-6 md:p-8">
        <h1 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
          Welcome to your admin dashboard. You can manage users, view stats, and
          customize settings here. This layout automatically adjusts for smaller
          screens, so it stays clean and user-friendly on any device.
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;
