"use client";

import { useCart } from "@/context/context";
import Image from "next/image";
import Link from "next/link";
import CartSummary from "@/components/CartSummary";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    getCartItemsCount,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white py-6 sm:py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
            Shopping Cart
          </h1>
          <div className="text-center py-12 sm:py-16">
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base">
              Browse our categories and discover our best deals!
            </p>
            <Link
              href="/"
              className="bg-yellow-400 text-black px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-sm sm:text-base"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Shopping Cart ({getCartItemsCount()}{" "}
            {getCartItemsCount() === 1 ? "item" : "items"})
          </h1>
          <button
            onClick={clearCart}
            className="text-red-400 hover:text-red-300 transition-colors text-sm sm:text-base self-start sm:self-auto"
          >
            Clear Cart
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
          {/* Cart Items - Full width on mobile, 2/3 on desktop */}
          <div className="lg:flex-1 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="bg-gray-900 rounded-lg p-3 sm:p-4 border border-gray-700"
              >
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  {/* Product Image */}
                  <div className="relative w-full sm:w-20 h-40 sm:h-20 flex-shrink-0">
                    <Image
                      src={item.selectedImage || item.image[0] || item.image}
                      alt={item.name}
                      fill
                      className="object-cover rounded-lg"
                      sizes="(max-width: 640px) 100vw, 80px"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    {" "}
                    {/* min-w-0 prevents flex item from overflowing */}
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-4">
                      <h3 className="font-semibold text-base sm:text-lg truncate">
                        {item.name}
                      </h3>
                      <p className="font-semibold text-sm sm:text-base whitespace-nowrap">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    {item.size && (
                      <p className="text-gray-400 text-xs sm:text-sm mt-1">
                        Size: {item.size}
                      </p>
                    )}
                    <p className="text-gray-400 text-xs sm:text-sm">
                      ${item.price} each
                    </p>
                    {/* Quantity Controls */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseQuantity(item.id, item.size)}
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-gray-600 flex items-center justify-center hover:border-yellow-400 transition-colors text-xs sm:text-sm"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="w-6 sm:w-8 text-center text-sm sm:text-base">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => increaseQuantity(item.id, item.size)}
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-gray-600 flex items-center justify-center hover:border-yellow-400 transition-colors text-xs sm:text-sm"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="text-red-400 hover:text-red-300 transition-colors text-xs sm:text-sm self-start sm:self-auto"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary - Full width on mobile, 1/3 on desktop */}
          <div className="lg:w-80 xl:w-96">
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
