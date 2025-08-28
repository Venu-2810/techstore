import React, { useState } from 'react';
import Header from './components/Header';
import ProductGrid from './components/product/ProductGrid';
import { CartProvider } from './contexts/CartContext';
import { ProductProvider } from './contexts/ProductContext';
import CartSummary from './components/cart/CartSummary';
import CartIcon from './components/cart/CartIcon';

import './App.css';


function App() {
  
return (
  <ProductProvider>
    <CartProvider>
    
    <div className="app-container">
        < Header/>
          <main className='main-content'>
            <ProductGrid />
        <CartSummary />
        </main>
        
        
    </div>
    </CartProvider>
    </ProductProvider>
    
  );
}

export default App;
