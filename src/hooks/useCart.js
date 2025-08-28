import { useState, useEffect } from "react"; 

const useCart = () => {
    const [cart, setCart] = useState(() => {
        try {
            const storedCart = localStorage.getItem('cart');
            return storedCart ?
            JSON.parse(storedCart) : [];
        } catch (error) {
            console.error("Failed to load cart from local storage", error);
            return [];
        }
    });
            useEffect(() => {
                try {
                    localStorage.setItem('cart',JSON.stringify(cart));
                } catch (error) {
                    console.error("Failed to save cart from local storage", error);
                }
            }, [cart]);

            const addToCart = (product) => {
                setCart((prevCart) => {
                    const existingItem = prevCart.find((item) => item.id === product.id

                    );
                    if (existingItem) {
                        return prevCart.map((item) => 
                            item.id === product.id ?
                        { ...item, quantity: item.quantity + 1} : item
                        );
                    } else {
                        return[...prevCart, { ...product, quantity: 1}];
                    }
                });
            };

            const removeFromCart = (productId) => 
            {
                setCart((prevCart) =>
                    prevCart.filter((item) => item.id !== productId)
                );
            };

            const clearCart = () => {
                setCart([]);
            };

            return{
                cart,
                addToCart,
                removeFromCart,
                clearCart,
            };

};
export default useCart;