import axios from "axios";

export interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  thumbnail: string;
}

export async function fetchProducts() {
  try {
    const res = await axios.get("https://dummyjson.com/products");
    return res.data;
  } catch (error) {
    console.error("Fetch products error:", error);
    throw new Error("Failed to fetch products");
  }
}

export async function fetchCategories() {
  try {
    const res = await axios.get("https://dummyjson.com/products/categories");
    return res.data;
  } catch (error) {
    console.error("Fetch categories error:", error);
    throw new Error("Failed to fetch categories");
  }
}

export async function searchProducts(query: string) {
  try {
    const res = await axios.get(`https://dummyjson.com/products/search?q=${query}`);
    return res.data;
  } catch (error) {
    console.error("Search products error:", error);
    throw new Error("Search failed");
  }
}

export async function fetchProductsByCategory(category: string) {
  const formattedCategory = category.trim().toLowerCase().replace(/\s+/g, "-");
  try {
    const res = await axios.get(
      `https://dummyjson.com/products/category/${formattedCategory}`
    );
    return res.data;
  } catch (error) {
    console.error("Invalid category error:", error);
    console.warn("Invalid category:", formattedCategory);
    return { products: [] };
  }
}
