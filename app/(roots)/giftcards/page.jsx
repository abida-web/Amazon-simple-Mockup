"use client";
import { giftCards } from "@/lib/assets";
import Link from "next/link";
import React, { useState } from "react";
import { FaGift, FaWallet, FaRedoAlt, FaTimes } from "react-icons/fa";

const GiftCards = () => {
  const [openModel, setOpenModel] = useState(null);
  const cards = [
    {
      name: "Redeem a gift card",
      icon: <FaGift size={20} color="black" />,
      action: "redeem",
    },
    {
      name: "View your balance",
      icon: <FaWallet size={20} color="black" />,
      action: "balance",
    },
    {
      name: "Reload",
      icon: <FaRedoAlt size={20} color="black" />,
      action: "reload",
    },
  ];

  const occasions = [...new Set(giftCards.map((card) => card.occasion))];
  const categories = [...new Set(giftCards.map((card) => card.category))];

  const renderModalContent = () => {
    switch (openModel) {
      case "redeem":
        return (
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl sm:text-2xl font-bold">
                Redeem a gift card
              </h2>
              <button
                onClick={() => setOpenModel(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={20} />
              </button>
            </div>
            <p className="mb-4 text-gray-600 text-sm sm:text-base">
              Enter your claim code below to apply it to your account.
            </p>
            <input
              type="text"
              placeholder="Enter the claim code"
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
            />
            <button className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-sm sm:text-base">
              Redeem
            </button>
          </div>
        );

      case "balance":
        return (
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl sm:text-2xl font-bold">
                Your gift card balance
              </h2>
              <button
                onClick={() => setOpenModel(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={20} />
              </button>
            </div>
            <p className="mb-2 text-gray-600 text-sm sm:text-base">
              Your available balance is:
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-green-600 mb-4">
              $4050
            </p>
            <button className="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors text-sm sm:text-base">
              View Transaction History
            </button>
          </div>
        );

      case "reload":
        return (
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl sm:text-2xl font-bold">
                Reload Your Card
              </h2>
              <button
                onClick={() => setOpenModel(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={20} />
              </button>
            </div>
            <p className="mb-4 text-gray-600 text-sm sm:text-base">
              Add funds to your gift card balance.
            </p>
            <input
              type="number"
              placeholder="Enter amount"
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
            />
            <button className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-sm sm:text-base">
              Reload Card
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mt-6 sm:mt-10 px-4 sm:px-6">
      {/* Top Cards Section */}
      <div className="flex flex-col md:flex-row justify-between gap-3 sm:gap-4">
        {cards.map((item, index) => (
          <div
            key={index}
            onClick={() => setOpenModel(item.action)}
            className="flex gap-2 sm:gap-3 bg-gray-300 font-semibold text-sm sm:text-lg text-black py-3 sm:py-4 px-3 sm:px-6 rounded-lg cursor-pointer hover:bg-gray-400 transition-colors flex-1 items-center justify-center min-h-[60px]"
          >
            <div>{item.icon}</div>
            <h1 className="text-center sm:text-left">{item.name}</h1>
          </div>
        ))}
      </div>

      {/* Modal */}
      {openModel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 sm:p-4 z-50">
          {renderModalContent()}
        </div>
      )}

      {/* Occasions Section */}
      <h1 className="text-xl sm:text-2xl lg:text-3xl mt-8 sm:mt-10 text-start text-gray-400 font-bold">
        Shop gift cards by occasion
      </h1>
      <div className="flex gap-3 sm:gap-5 mt-4 sm:mt-5 overflow-x-auto pb-4 hide-scrollbar">
        {occasions.map((occasion) => (
          <div
            key={occasion}
            className="min-w-[200px] sm:min-w-[300px] lg:w-[25rem] h-[10rem] sm:h-[15rem] flex flex-col flex-shrink-0"
          >
            <Link
              href={`/giftcards/${encodeURIComponent(
                occasion.toLowerCase().replace(/\s+/g, "-")
              )}`}
            >
              <img
                src="./card.png"
                className="object-cover w-full h-20 sm:h-32 lg:h-auto rounded-lg"
                alt={occasion}
              />
              <h1 className="mt-2 sm:mt-3 text-sm sm:text-lg font-semibold">
                {occasion}
              </h1>
            </Link>
          </div>
        ))}
      </div>

      {/* Categories Section */}
      <h1 className="text-xl sm:text-2xl lg:text-3xl mt-8 sm:mt-10 text-start font-bold text-gray-400">
        Shop gift cards by category
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-3 sm:gap-4 lg:gap-5 mt-4 sm:mt-5">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/giftcards/${encodeURIComponent(
              category.toLowerCase().replace(/\s+/g, "-")
            )}`}
            className="block"
          >
            <h1 className="bg-amber-400 text-sm sm:text-md text-center font-semibold py-2 sm:py-3 w-full px-3 sm:px-4 rounded-lg hover:bg-amber-500 transition-colors">
              {category}
            </h1>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default GiftCards;
