import { createContext, useContext, useState, useMemo } from "react";
import { initialProducts } from "../data/product";
import { ToastContainer, toast,Bounce } from 'react-toastify';


const CartContext = createContext();

export const CartProvider = (props) => {
  const [cart, setCart] = useState([]);

  const products = initialProducts;

  // add item into cart
  const addToCart = (product) => {
    toast.success('Item Added to Cart', {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });

    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // remove item from cart
  const removeFromCart = (productId, removeAll = false) => {
        toast.success('Item remove from  Cart', {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === productId
      );

      if (!existingItem) return prevCart;

      if (removeAll || existingItem.quantity === 1) {
        return prevCart.filter((item) => item.id !== productId);
      } else {
        return prevCart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
    });
  };

  // clear cart
  const clearCart = () => setCart([]);

  // total quantity
  const cartCount = useMemo(
    () =>
      cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  // total price
  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    [cart]
  );

  // console.log("my cart :", cart);

  return (
    <CartContext.Provider
      value={{
        products,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {props.children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);