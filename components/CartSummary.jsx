"use client";

import { useCart } from "@/context/context";
import Link from "next/link";

const CartSummary = () => {
  const { cart, getCartTotal, getCartItemsCount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="bg-gray-900 p-4 sm:p-6 rounded-lg border border-gray-700">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
          Cart Summary
        </h2>
        <p className="text-gray-400 text-sm sm:text-base">Your cart is empty</p>
        <Link
          href="/"
          className="block w-full bg-yellow-400 text-black text-center py-2 sm:py-3 rounded-lg mt-3 sm:mt-4 font-semibold hover:bg-yellow-500 transition-colors text-sm sm:text-base"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-gray-900 p-4 sm:p-6 rounded-lg border border-gray-700 sticky top-4">
      <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
        Order Summary
      </h2>

      <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
        <div className="flex justify-between text-sm sm:text-base">
          <span>Items ({getCartItemsCount()})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm sm:text-base">
          <span>Shipping</span>
          <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between text-sm sm:text-base">
          <span>Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-600 pt-2 sm:pt-3">
          <div className="flex justify-between font-semibold text-base sm:text-lg">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <button className="w-full bg-yellow-400 text-black py-2 sm:py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors mb-2 sm:mb-3 text-sm sm:text-base">
        Proceed to Checkout
      </button>

      <Link
        href="/"
        className="block w-full text-center border border-yellow-400 text-yellow-400 py-2 sm:py-3 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-colors text-sm sm:text-base"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default CartSummary;
