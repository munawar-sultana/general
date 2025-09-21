"use client";

import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen font-sans text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b">
        <h1 className="text-xl font-bold">General Store</h1>
        <nav className="space-x-4">
          <a href="#products" className="hover:underline">Products</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-8 px-6 py-10">
        {/* store.jpg کو public/ فولڈر میں رکھیں */}
        <img
          src="/store.jpg"
          alt="General Store"
          className="w-full md:w-1/2 rounded-lg shadow object-cover"
        />

        <div className="md:w-1/2 max-w-xl">
          <h2 className="text-3xl font-bold">Welcome to Our General Store</h2>
          <p className="mt-3 text-gray-600">
            Daily essentials, groceries, snacks, and much more at one place.
          </p>
          <button className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="px-6 py-10 bg-gray-50">
        <h2 className="text-2xl font-bold text-center">Popular Products</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/rice.jpg"
              alt="Rice"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Basmati Rice</h3>
            <p className="text-sm text-gray-600">5kg bag</p>
            <p className="mt-2 font-semibold">Rs. 1200</p>
          </div>

          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/oil.jpg"
              alt="Cooking Oil"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Cooking Oil</h3>
            <p className="text-sm text-gray-600">1 liter</p>
            <p className="mt-2 font-semibold">Rs. 450</p>
          </div>

          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/biscuits.jpg"
              alt="Biscuits"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Biscuits</h3>
            <p className="text-sm text-gray-600">Family Pack</p>
            <p className="mt-2 font-semibold">Rs. 200</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 py-6 text-center border-t">
        <p>
          Need help? Email{" "}
          <a className="underline" href="mailto:info@generalstore.com">
            info@generalstore.com
          </a>
        </p>
        <p className="mt-2">© {new Date().getFullYear()} General Store</p>
      </footer>
    </main>
  );
};

export default HomePage;
