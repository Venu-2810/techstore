import { useState } from 'react';
import { useCart } from '../../contexts/CartContext';
import './ProductCard.css';
import CartSummary from '../cart/CartSummary';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    console.log('Add to Cart button clicked for product:',product.name);
    addToCart(product);
  };
    

    return (
     <div className='product-card'
      style={{
        display:'flex',
        flexDirection:'column',
        justifyContent:'space-between',
        border:'1px solid #ddd',
        padding:'16px',
        width:'250px',
        borderRadius:'8px',
        boxSizing:'border-box',
        height:'100%',
        }}>

      
        
            <img
              src={product.image}
              alt={product.name}
              style={{
                width:'100%',
                height:'180px',
                objectFit:'cover',
                borderRadius:'4px',
              }}
              
              />
              <div className='product-info'>
                <h3 className='product-name'>{product.name}</h3>
                <p className='product-description'>{product.description}</p>
                <p className='product-price'>{product.price}</p>
                </div>

              <button style={{
                marginTop: '10px',
                padding: '8px 16px',
                backgroundColor: '#5a52e8ff',
                color: '#fff',
                border:'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
              onClick = {handleAddToCart} >
                Add to Cart
                </button>
        </div>
        
    );
};

export default ProductCard;