"use client";
import React, { useEffect, useState } from "react";
import { SiAmazon } from "react-icons/si";
import { FiMapPin } from "react-icons/fi";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { DropdownMenuDemo } from "./AithenticationDropDown";
import Link from "next/link";
import { products, shorted } from "@/lib/assets";

const SearchSection = () => {
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [selectCategory, setSelectCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [search, setSearch] = useState("");
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const categories = ["Kids", "Men", "Women"];

  // Fetch user location based on IP
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        setDeliveryLocation(
          `${data.city}, ${data.region}, ${data.country_name}`
        );
      } catch (error) {
        console.error("Error fetching location:", error);
        setDeliveryLocation("Location not available");
      }
    };

    fetchLocation();
  }, []);

  const filteredProducts = shorted.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchQuery);
  };

  const handleLanguageChange = (e) => {
    setCurrentLanguage(e.target.value);
  };

  return (
    <div className="flex items-center justify-center">
      Search
      <div className="grid gap-10 grid-cols-3 h-15 w-full mt-3 border-b ">
        <div className="flex  ">
          <Link href="/">
            <SiAmazon
              size={40}
              color="oklch(85.2% 0.199 91.936)"
              className="mr-5"
            />
          </Link>
          <FiMapPin className=" mr-2 mt-2" />
          <div className="flex flex-col ">
            <p>Deliver to</p>
            <h1>{deliveryLocation}</h1>
          </div>
        </div>

        <div className="flex justify-center items-center -ml-45 w-[43rem]">
          <form onSubmit={handleSearch} className="flex w-full ">
            <div className="flex bg-gray-300 rounded-l-md overflow-hidden border border-gray-300">
              <select
                value={selectCategory}
                onChange={(e) => setSelectCategory(e.target.value)}
                className="px-2 py-2 w-15 border-r text-black border-gray-300 bg-gray-50 text-sm focus:outline-none"
              >
                {categories.map((category, index) => (
                  <option value={category} key={index}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <input
              className="flex-1 px-4 py-2 border-y border-gray-300 focus:outline-none text-black"
              type="text"
              placeholder="Search Amazon"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 px-4 rounded-r-md border border-yellow-500"
            >
              <FaSearch className="text-gray-800" />
            </button>
          </form>

          {search && (
            <div className="absolute top-full mt-2 w-[43rem] bg-white z-10 border border-gray-300 rounded-md shadow-lg">
              {filteredProducts.length > 0 ? (
                <div className="grid lg:grid-cols-1 grid-cols-1 max-h-96 overflow-y-auto">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="p-4 border-b border-gray-200 hover:bg-gray-100"
                    >
                      <div className="flex items-center space-x-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="object-cover h-16 w-16"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-black">
                            {product.name}
                          </h3>
                          <p className="text-gray-600">{product.rating}⭐</p>
                        </div>
                        <Link href={`/product/${product.id}`}>
                          <button className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 rounded-md text-black font-semibold">
                            View
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-500">
                  No Products Found
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-start ml-19">
          <select
            value={currentLanguage}
            onChange={handleLanguageChange}
            className="px-2 py-1 mt-4 border-none bg-black font-semibold text-white"
          >
            <option value="en">EN</option>
            <option value="fr">FR</option>
            <option value="es">ES</option>
            <option value="de">DE</option>
            <option value="ar">AR</option>
            <option value="zh">ZH</option>
            <option value="ja">JA</option>
          </select>
          <DropdownMenuDemo />
          <Link href="/cart">
            <FaShoppingCart
              className="mt-3 ml-4"
              color="oklch(85.2% 0.199 91.936)"
              size={40}
            />
          </Link>
          <p className="text-yellow-400 font-semibold mt-8 ml-2">Cart</p>
        </div>
      </div>
    </div>
  );
};

export default SearchSection;
