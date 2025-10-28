"use client";

import CatFiltering from "@/components/SubCatFiltering";
import { giftCards } from "@/lib/assets";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { FaFilter, FaTimes } from "react-icons/fa";

const EachGiftCard = () => {
  const params = useParams();
  const { filter } = params;
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  if (!filter) {
    return <div>No filter specified.</div>;
  }

  const [selectBrand, setSelectBrand] = useState("");
  const [selectCategory, setSelectCategory] = useState("");
  const [selectSubCategory, setSelectSubCategory] = useState("");

  const decodedFilter = decodeURIComponent(filter).replace(/-/g, " ");
  const filteredDeals = giftCards.filter((item) => {
    return (
      (item.category.toLowerCase() === decodedFilter.toLowerCase() ||
        item.occasion.toLowerCase() === decodedFilter.toLowerCase()) &&
      (selectBrand ? item.brand === selectBrand : true) &&
      (selectCategory ? item.category === selectCategory : true) &&
      (selectSubCategory ? item.subCategory === selectSubCategory : true)
    );
  });

  //--------BrandsFilter--------
  const brands = [...new Set(giftCards.map((item) => item.brand))];
  const categories = [...new Set(giftCards.map((item) => item.category))];
  const subcategories = [...new Set(giftCards.map((item) => item.subCategory))];

  const FilterSidebar = () => (
    <div className="mt-5">
      <p className="font-semibold">Department</p>
      <Link href={`/giftcards`} className="cursor-pointer">
        <p className="pl-4 hover:text-yellow-400">Gift cards</p>
      </Link>

      <div className="mt-5">
        <p className="font-semibold">Brands</p>
        {brands.map((brand) => (
          <div className="flex gap-2" key={brand}>
            <CatFiltering
              type="checkbox"
              name="brands"
              checked={selectBrand === brand}
              value={brand}
              onChange={() =>
                setSelectBrand(selectBrand === brand ? "" : brand)
              }
              className="scale-115"
            />
            <h1 className="text-sm sm:text-base">{brand}</h1>
          </div>
        ))}
      </div>

      <h1 className="mt-5 font-semibold">Categories</h1>
      {categories.map((category) => (
        <div key={category} className="flex gap-2 pt-2">
          <CatFiltering
            type="radio"
            name="categories"
            checked={selectCategory === category}
            value={category}
            onChange={() =>
              setSelectCategory(selectCategory === category ? "" : category)
            }
            className="scale-115"
          />
          <h1 className="text-sm sm:text-base">{category}</h1>
        </div>
      ))}

      <h1 className="mt-5 font-semibold">Details</h1>
      {subcategories.map((sub) => (
        <div key={sub} className="flex gap-2 pt-2 cursor-pointer">
          <CatFiltering
            type="checkbox"
            name="sub"
            checked={selectSubCategory === sub}
            value={sub}
            onChange={() =>
              setSelectSubCategory(selectSubCategory === sub ? "" : sub)
            }
            className="scale-115"
          />
          <h1 className="text-sm sm:text-base">{sub}</h1>
        </div>
      ))}
    </div>
  );

  return (
    <div className="px-4 sm:px-6">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex items-center justify-between mt-4">
        <h1 className="text-lg font-semibold">
          Showing Results for: {decodedFilter}
        </h1>
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center gap-2 bg-yellow-400 text-black py-2 px-4 rounded-lg font-semibold text-sm"
        >
          <FaFilter />
          {showMobileFilters ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 lg:gap-0">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar />
        </div>

        {/* Mobile Filters */}
        {showMobileFilters && (
          <div className="lg:hidden bg-gray-100 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Filters</h3>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={20} />
              </button>
            </div>
            <FilterSidebar />
          </div>
        )}

        {/* Products Grid */}
        <div className="mt-4 lg:mt-5">
          {/* Desktop Title */}
          <h1 className="hidden lg:block ml-4 lg:ml-10 text-lg pb-3">
            Showing Results for: {decodedFilter}
          </h1>

          {filteredDeals.length === 0 ? (
            <p className="text-center py-8">No gift cards found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-0 lg:ml-10">
              {filteredDeals.map((card) => (
                <div
                  key={card.id}
                  className="w-full max-w-sm lg:w-[25rem] my-3 lg:my-5 mx-auto lg:mx-0"
                >
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-48 lg:h-auto object-cover rounded-lg"
                  />
                  <h3 className="font-semibold mt-3 text-lg lg:text-xl">
                    {card.name}
                  </h3>
                  <p className="text-sm text-yellow-400 mt-1">
                    {card.description}
                  </p>
                  <div className="flex gap-3 lg:gap-10 text-black my-3 flex-wrap">
                    <p className="bg-gray-400 rounded-lg py-1 lg:py-2 px-2 lg:px-4 text-sm lg:text-base">
                      ${card.price}
                    </p>
                    <p className="bg-gray-400 rounded-lg py-1 lg:py-2 px-2 lg:px-4 text-sm lg:text-base">
                      {card.brand}
                    </p>
                  </div>
                  <div className="flex gap-3 lg:gap-7 flex-wrap text-sm lg:text-base">
                    <p>Designs:</p>
                    {card.designs.map((design) => (
                      <span
                        key={design}
                        className="font-semibold hover:text-yellow-400"
                      >
                        {design}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 lg:gap-7 mt-2 flex-wrap text-sm lg:text-base">
                    <p>Tags:</p>
                    {card.tags.map((tag) => (
                      <p key={tag}>#{tag}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EachGiftCard;
