import { createContext, useContext, useState, useEffect } from "react";
const AppContext = createContext();

const AppProvider = ({ children }) => {
  // Search State
  const [search, setSearch] = useState("");

  // Cart State
const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");

  return savedCart ? JSON.parse(savedCart) : [];
});

  // Add To Cart
  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );

      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
  setCart(cart.filter((item) => item.id !== id));
};

const updateQuantity = (id, type) => {
  const updatedCart = cart
    .map((item) => {
      if (item.id === id) {
        if (type === "inc") {
          return { ...item, qty: item.qty + 1 };
        }

        if (type === "dec") {
          return { ...item, qty: item.qty - 1 };
        }
      }
      

      return item;
    })
    .filter((item) => item.qty > 0);

  setCart(updatedCart);
};
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);



  return (
    <AppContext.Provider
     value={{
  search,
  setSearch,
  cart,
  setCart,
  addToCart,
  removeFromCart,
  updateQuantity,
}}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;

export const useAppContext = () => {
  return useContext(AppContext);
};