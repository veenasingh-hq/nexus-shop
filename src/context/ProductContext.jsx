import { createContext, useState, useEffect, useContext } from 'react';
import { api } from '../services/api';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search aur filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState(1000); // Max price limit
  const [sortBy, setSortBy] = useState('popular'); // popular, lowToHigh, highToLow

  // Initial Fetch
  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      const [allProducts, allCategories] = await Promise.all([
        api.getAllProducts(),
        api.getCategories()
      ]);
      setProducts(allProducts);
      setCategories(allCategories);
      setLoading(false);
    };

    fetchInitialData();
  }, []);

  // Filtering Logic (Computation)
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesPrice = product.price <= priceRange;
    
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'lowToHigh') return a.price - b.price;
    if (sortBy === 'highToLow') return b.price - a.price;
    return b.rating?.rate - a.rating?.rate; // Popularity sorting based on ratings
  });

  return (
    <ProductContext.Provider value={{
      products: filteredProducts, // UI ko filtered products milenge seedha
      allCategories: categories,
      loading,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      priceRange,
      setPriceRange,
      sortBy,
      setSortBy
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);