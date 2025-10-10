"use client";
import { useEffect, useState } from "react";
import {
  fetchProducts,
  fetchCategories,
  searchProducts,
  fetchProductsByCategory,
  Product,
} from "../lib/api";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ProductList from "../components/ProductList";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchProducts();
        const cat = await fetchCategories();
        setProducts(data.products);
        setCategories(cat);
      } catch (err) {
        console.error(err);
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSearch = async (query: string) => {
    try {
      setLoading(true);
      const data = await searchProducts(query);
      setProducts(data.products);
    } catch {
      setError("Search failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCategory = async (category: string) => {
    try {
      setLoading(true);
      if (category === "") {
        const data = await fetchProducts();
        setProducts(data.products);
      } else {
        const data = await fetchProductsByCategory(category);
        setProducts(data.products);
      }
    } catch {
      setError("Category filter failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen text-lg text-gray-700">
        ⏳ Loading products...
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        ⚠️ {error}
      </div>
    );

  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-50 p-6">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-6">
        <h1 className="text-xl md:text-5xl font-extrabold text-center text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
          🛒 Product Explorer
        </h1>
        <p className="text-center text-gray-700 md:text-lg">
          Explore amazing products with live search and category filters
        </p>
      </header>

      {/* Search & Category */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 mb-8 justify-center items-center">
        <div className="flex-1 w-full md:max-w-md">
          <SearchBar onSearch={handleSearch} />
        </div>
        <div className="flex-1 w-full md:max-w-xs">
          <CategoryFilter categories={categories} onSelect={handleCategory} />
        </div>
      </div>

      {/* Product Grid */}
      <section className="max-w-6xl mx-auto">
        <ProductList products={products} />
      </section>
    </main>
  );
}
