"use client";
import CatFiltering from "@/components/SubCatFiltering";
import { shorted, todaysDeals } from "@/lib/assets";
import Link from "next/link";
import React, { useState, useCallback } from "react";
import { FaStar } from "react-icons/fa";

const TodaysDeals = () => {
  const [selectDeal, setSelectDeal] = useState("");
  const [currentSize, setCurrentSize] = useState("S");
  const [selectCategory, setSelectCategory] = useState("");
  const [selectSubCategory, setSelectSubCategory] = useState("");
  const [products, setProducts] = useState(todaysDeals);

  //--------DealsButton--------
  const deals = [...new Set(todaysDeals.map((item) => item.dealName))];
  //--------CategoriesFilters-----
  const categories = [...new Set(todaysDeals.map((item) => item.category))];
  //--------SubCategories---------
  const subCategories = [
    ...new Set(todaysDeals.map((item) => item.subCategory)),
  ];

  const clearFilters = () => {
    setCurrentSize("S");
    setSelectCategory("");
    setSelectDeal("");
    setSelectSubCategory("");
  };

  const filteredDeals = todaysDeals.filter((item) => {
    return (
      (selectCategory ? item.category === selectCategory : true) &&
      (selectDeal ? item.dealName === selectDeal : true) &&
      (selectSubCategory ? item.subCategory === selectSubCategory : true)
    );
  });

  const inStocksIds = todaysDeals
    .filter((item) => item.stock > 0)
    .map((item) => item.id);

  // Fixed: Use useCallback to prevent recreation on every render
  const handleShopping = useCallback((id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id && item.stock > 0
          ? { ...item, stock: item.stock - 1 }
          : item
      )
    );
  }, []);

  // Fixed: Format date properly
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div>
      <div className="flex mt-10 items-center justify-between">
        {deals.map((deal) => (
          <button
            key={deal}
            onClick={() => setSelectDeal(selectDeal === deal ? "" : deal)}
            className={`bg-gray-300 text-black transition-all px-3 py-2 rounded-lg ${
              selectDeal === deal && "scale-95 duration-300 bg-yellow-400"
            }`}
          >
            {deal}
          </button>
        ))}
      </div>

      {/*Filtering Section */}
      <div className="grid lg:grid-cols-[350px_1fr] md:grid-cols-2 grid-cols-1 mt-5">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <h1 className="font-semibold">Gender:</h1>
            {categories.map((cat) => (
              <div key={cat} className="flex gap-2">
                <CatFiltering
                  type="radio"
                  name="category"
                  value={cat}
                  checked={selectCategory === cat}
                  onChange={() => setSelectCategory(cat)}
                />
                <h1>{cat}</h1>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="font-semibold">Looking for: </h1>
            {subCategories.map((cat) => (
              <div key={cat} className="flex gap-2">
                <CatFiltering
                  type="checkbox"
                  name="subcategory"
                  value={cat}
                  checked={selectSubCategory === cat}
                  onChange={() =>
                    setSelectSubCategory(selectSubCategory === cat ? "" : cat)
                  }
                />
                <h1>{cat}</h1>
              </div>
            ))}
          </div>
          <button
            className="w-full rounded-full hover:bg-yellow-600 bg-yellow-400 py-2"
            onClick={clearFilters}
          >
            Clear Filtering
          </button>
        </div>

        {/*Products Section */}
        <div className="grid grid-cols-3 gap-4 ml-10">
          {filteredDeals.map((deal) => (
            <div
              key={deal.id}
              className="flex flex-col py-5 px-5 w-[18rem] bg-gray-900 border"
            >
              <img
                src={deal.image}
                className="w-[13rem] h-[12rem] object-cover"
                alt={deal.name}
              />
              <h1 className="font-semibold mt-3">{deal.name}</h1>
              <div className="flex mt-2 gap-3">
                <p className="text-yellow-400">${deal.price}</p>
                <p>Discounted : {deal.discount}%</p>
              </div>
              <div className="flex gap-1 items-center">
                <p>{deal.rating}</p>
                <FaStar size={13} color="oklch(85.2% 0.199 91.936)" />
              </div>
              <p>Stock : {deal.stock > 0 ? "In Stock" : "Out of Stock"}</p>
              <select
                value={currentSize}
                onChange={(e) => setCurrentSize(e.target.value)}
                className="px-2 py-1 mt-4 border-none bg-black font-semibold text-white"
              >
                {deal.sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <p className="font-semibold mt-2">
                EndDate :{" "}
                <span className="font-normal text-yellow-400">
                  {formatDate(deal.dealEnds)}
                </span>
              </p>

              {/* Fixed: Proper button rendering and click handling */}
              {deal.stock > 0 ? (
                <Link href="/cart">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleShopping(deal.id);
                    }}
                    className="w-full rounded-full py-1 mt-2 bg-yellow-400 hover:bg-yellow-600"
                  >
                    Add to List
                  </button>
                </Link>
              ) : (
                <button
                  disabled
                  className="w-full rounded-full py-1 mt-2 cursor-not-allowed text-black bg-gray-300"
                >
                  Sold Out!
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodaysDeals;
