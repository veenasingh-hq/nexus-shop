const BASE_URL = 'https://fakestoreapi.com';

export const api = {
  // 1. Saare products get karne ke liye (AllProducts page ke liye)
  getAllProducts: async () => {
    try {
      const response = await fetch(`${BASE_URL}/products`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.ok ? response.json() : [];
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  },

  // 2. Single product details ke liye (ProductDetail page ke liye)
  getProductById: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/products/${id}`);
      return await response.json();
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      return null;
    }
  },

  // 3. Categories list fetch karne ke liye (Sidebar filters ke liye)
  getCategories: async () => {
    try {
      const response = await fetch(`${BASE_URL}/products/categories`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching categories:", error);
      return [];
    }
  }
};