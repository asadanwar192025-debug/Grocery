import React from "react";
import { useAppContext } from "../../context/AppContext";
import { RiDeleteBin6Line } from "react-icons/ri";

const Cart = () => {
const { cart, updateQuantity, removeFromCart } = useAppContext();
  const totalPrice = cart.reduce(
  (total, item) => total + item.price * item.qty,
  0
);
const totalItems = cart.reduce(
  (total, item) => total + item.qty,
  0
);
const deliveryFee = totalPrice > 0 ? 5 : 0;
const grandTotal = totalPrice + deliveryFee;

  return (
    <section className="max-w-7xl mx-auto px-5 py-32">
      <h1 className="text-4xl font-bold mb-10">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-3xl font-semibold text-zinc-500">
            Your Cart is Empty
          </h2>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Side */}
          <div className="md:col-span-2 space-y-5">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-zinc-100 rounded-xl p-5 flex items-center justify-between"
              >
                <div className="flex items-center gap-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-28 h-28 object-contain"
                  />

                  <div>
                    <h2 className="text-xl font-bold">{item.title}</h2>

                    <p className="text-orange-500 font-semibold mt-2">
                      ${item.price.toFixed(2)}
                    </p>

                    <div className="flex items-center gap-3 mt-4">
  <button
    onClick={() => updateQuantity(item.id, "dec")}
    className="w-9 h-9 rounded-full bg-orange-500 hover:bg-orange-600 text-white transition"
  >
    -
  </button>

<span className="font-bold text-lg w-8 text-center">
  {item.qty}
</span>

  <button
    onClick={() => updateQuantity(item.id, "inc")}
    className="w-8 h-8 rounded bg-orange-500 text-white"
  >
    +
  </button>
</div>

<button
  onClick={() => removeFromCart(item.id)}
  className="text-red-500 font-semibold mt-4"
>
   <RiDeleteBin6Line />
</button>

                    
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side */}
          <div className="bg-zinc-100 rounded-xl p-6 h-fit sticky top-30">
            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="border-t pt-4 space-y-3">

  <div className="flex justify-between">
    <span>Subtotal</span>
    <span>${totalPrice.toFixed(2)}</span>
  </div>

  <div className="flex justify-between">
    <span>Delivery</span>
    <span>${deliveryFee.toFixed(2)}</span>
  </div>

  <div className="flex justify-between text-xl font-bold border-t pt-3">
    <span>Total</span>
    <span>${grandTotal.toFixed(2)}</span>
  </div>

</div>

            <button className="w-full mt-6 bg-gradient-to-b from-orange-400 to-orange-500 text-white py-3 rounded-lg">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;