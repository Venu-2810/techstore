import React from "react";
import { useCart } from "../../contexts/CartContext";

const CartSummary = () => {
    const { items,removeFromCart,updateQuantity,getTotalPrice, clearCart } = useCart();

    const handleCheckout = () => {
        if (items.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        alert(`Thank you for your purchase!\nTotal: $${getTotalPrice().toFixed(2)}`);
        clearCart();
    };

    return (
        <div className="cart-summary">
            <h2>Shopping Cart</h2>

            {items.length === 0 && <p>Your cart is empty</p>}
            {items.map((item) => (
                <div key={item.id} className="cart-item">
                    <span>{item.name}</span>
                    <span>${item.price}</span>
                    <span>Qty:{item.quantity}</span>

                    <button onClick={() =>updateQuantity(item.id, item.quantity + 1)}>+</button>
                    <button onClick={() =>updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <button onClick={() =>removeFromCart(item.id)}>Remove</button>
                    </div>
            ))}
            
            <h3>Total: ${getTotalPrice().toFixed(2)} </h3>

            <button onClick={handleCheckout}>
                Checkout(${getTotalPrice().toFixed(2)})
            </button>
        </div>
    );
};

export default CartSummary;