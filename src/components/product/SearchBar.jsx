import { useState } from "react";
import './SearchBar.css'

const SearchBar = ({ searchTerm, selectedCategory, onSearchChange, onCategoryChange}) => {
    
  return (
        <div className="search-bar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
              />
              <select
                value={selectedCategory}
                onChange={(e) => 
                  onCategoryChange(e.target.value)}
                className="category-filter"
              >
                <option value="all">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelery</option>
                <option value="men's clothing"> Men's Clothing</option>
                <option value="women's clothing">Women's Clothing</option>
                <option value="footwear">Footwear</option>

              </select>
              
              </div>
    );
};
   

export default SearchBar;