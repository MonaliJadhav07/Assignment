import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard.jsx';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [limit] = useState(9);
  const [skip, setSkip] = useState(0);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [skip]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get('https://dummyjson.com/products/categories');
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = () => {
    if (search.trim() === '') return fetchProducts();
    axios
      .get(`https://dummyjson.com/products/search?q=${search}`)
      .then(res => setProducts(res.data.products))
      .catch(err => console.error(err));
  };

  const handleCategoryFilter = (category) => {
    setCategoryFilter(category);
    if (category === '') {
      fetchProducts();
    } else {
      axios
        .get(`https://dummyjson.com/products/category/${category}`)
        .then(res => setProducts(res.data.products))
        .catch(err => console.error(err));
    }
  };

  return (
    <div>
      <h1 className="mb-4">Product List</h1>

      <div className="mb-3 d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Search by title..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>Search</button>

        <select
          className="form-select"
          value={categoryFilter}
          onChange={e => handleCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(cat => {
            // If cat is an object, use a property; if it's a string, use it directly
            const value = typeof cat === 'string' ? cat : cat.slug || cat.name || JSON.stringify(cat);
            const label = typeof cat === 'string' ? cat : cat.name || value;
            return <option key={value} value={value}>{label}</option>;
          })}
        </select>
      </div>

      <div className="row">
        {products.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between mt-4">
        <button
          className="btn btn-secondary"
          onClick={() => setSkip(prev => Math.max(prev - limit, 0))}
        >
          Previous
        </button>
        <button className="btn btn-secondary" onClick={() => setSkip(prev => prev + limit)}>
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductList;
