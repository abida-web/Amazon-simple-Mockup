"use client";

import { PriceFiltering } from "@/components/PriceFiltering";
import CatFiltering from "@/components/SubCatFiltering";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { shorted } from "@/lib/assets";
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import * as React from "react";

const CategoryPage = ({ params }) => {
  const { name } = React.use(params);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectSub, setSelectSub] = useState("");
  const [selectCat, setSelectCat] = useState("");
  const [selectSize, setSelectSize] = useState("");
  const [priceRange, setPriceRange] = useState([1000, 5000]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Use useMemo to cache the initial filtered products
  const initialFiltered = useMemo(
    () => shorted.filter((product) => product.category === name),
    [name] // Only recalculate when name changes
  );

  // Apply all filters whenever selectSub, selectCat, or initialFiltered changes
  useEffect(() => {
    let filtered = initialFiltered;

    // Apply subcategory filter
    if (selectSub) {
      filtered = filtered.filter(
        (product) => product.subCategory === selectSub
      );
    }

    // Apply category filter
    if (selectCat) {
      filtered = filtered.filter((product) => product.category === selectCat);
    }

    // Apply size filter
    if (selectSize) {
      filtered = filtered.filter((product) =>
        product.sizes.includes(selectSize)
      );
    }

    setFilteredProducts(filtered);
  }, [selectSub, selectCat, selectSize, initialFiltered]);

  const handleFilterChange = (filteredItems) => {
    setFilteredProducts(filteredItems);
  };

  /* ------SubCategoryFiltering-------*/
  const subCatFilterSet = [...new Set(shorted.map((item) => item.subCategory))];

  /* ------CategoryFiltering-------*/
  const catFilterSet = [...new Set(shorted.map((item) => item.category))];

  /* ------SizingFiltering-------*/
  const sizeFilterSet = [...new Set(shorted.flatMap((item) => item.sizes))];

  // Handle size selection (toggle behavior)
  const handleSizeClick = (size) => {
    setSelectSize(selectSize === size ? "" : size);
  };

  return (
    <div className="relative px-4 sm:px-6 lg:px-8 text-black">
      {/* Mobile Filter Button - Commented Out */}
      <div className="lg:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40">
        <Button
          onClick={() => setShowMobileFilters(true)}
          className="bg-yellow-400 text-black hover:bg-yellow-500 px-8 py-3 rounded-full shadow-lg"
        >
          Filters
        </Button>
      </div>
      {/* Mobile Filters Overlay - Commented Out */}
      {showMobileFilters && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex flex-col">
          <div className="bg-white h-4/5 mt-auto rounded-t-2xl p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Filters</h3>
              <Button
                variant="ghost"
                onClick={() => setShowMobileFilters(false)}
                className="text-xl"
              >
                ✕
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold mb-3 text-sm">Price Range</h3>
                <Slider
                  defaultValue={[1000, 5000]}
                  min={0}
                  max={10000}
                  step={10}
                  value={priceRange}
                  onValueChange={(value) => setPriceRange(value)}
                />
                <div className="flex justify-between mt-2 text-sm">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-3 text-sm">Sizes</h3>
                <div className="flex flex-wrap gap-2">
                  {sizeFilterSet.map((size, index) => (
                    <Button
                      key={index}
                      variant={selectSize === size ? "default" : "outline"}
                      onClick={() => handleSizeClick(size)}
                      className={`min-w-[45px] h-10 text-sm ${
                        selectSize === size
                          ? "bg-yellow-400 text-black hover:bg-yellow-500"
                          : ""
                      }`}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectSub("");
                    setSelectCat("");
                    setSelectSize("");
                    setPriceRange([1000, 5000]);
                  }}
                  className="flex-1"
                >
                  Clear All
                </Button>
                <Button
                  onClick={() => setShowMobileFilters(false)}
                  className="flex-1 bg-yellow-400 text-black hover:bg-yellow-500"
                >
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      Filters page
      <h2 className="my-5 text-xl sm:text-2xl lg:text-3xl text-center border-b border-yellow-400 border-shadow pb-4">
        {name}
      </h2>
      <div className="absolute top-0 right-0 lg:right-4">
        <PriceFiltering
          filtered={initialFiltered}
          onFilterChange={handleFilterChange}
        />
      </div>
      <div className="grid gap-5 grid-cols-1">
        {/* Desktop Filters Sidebar - Commented Out */}
        <div className="hidden lg:block w-full h-full bg-white p-4 rounded-lg shadow">
          <div className="w-full h-full">
            <div className="flex flex-col">
              <h3 className="font-bold mb-2">Specify</h3>
              {subCatFilterSet.map((sub, index) => (
                <div key={index} className="flex items-center mb-2">
                  <CatFiltering
                    name="subcat"
                    type="checkbox"
                    value={sub}
                    checked={selectSub === sub}
                    onChange={() => setSelectSub(selectSub === sub ? "" : sub)}
                  />
                  <label className="ml-2">{sub}</label>
                </div>
              ))}
            </div>
            <div className="flex flex-col mt-4">
              <h3 className="font-bold mb-2">Gender</h3>
              {catFilterSet.map((cat, index) => (
                <div key={index} className="flex items-center mb-2">
                  <CatFiltering
                    name="cat"
                    type="radio"
                    value={cat}
                    checked={selectCat === cat}
                    onChange={() => setSelectCat(cat)}
                  />
                  <label className="ml-2">{cat}</label>
                </div>
              ))}
            </div>
            <div className="flex flex-col mt-4">
              <h3 className="font-bold mb-2">Sizes</h3>
              <div className="flex flex-wrap gap-2">
                {sizeFilterSet.map((size, index) => (
                  <Button
                    key={index}
                    variant={selectSize === size ? "default" : "outline"}
                    onClick={() => handleSizeClick(size)}
                    className={`min-w-[40px] ${
                      selectSize === size
                        ? "bg-yellow-400 text-black hover:bg-yellow-500"
                        : ""
                    }`}
                  >
                    {size}
                  </Button>
                ))}
              </div>
              <Slider
                defaultValue={[1000, 5000]}
                min={0}
                max={10000}
                step={10}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value)}
                className="mt-10"
              />
              <div className="flex justify-between">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>

            <div className="mt-6">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectSub("");
                  setSelectCat("");
                  setSelectSize("");
                }}
                className="w-full"
              >
                Clear All Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="w-full h-full grid gap-4 grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white text-black flex flex-col p-3 sm:p-4 lg:p-5 border-2 border-yellow-400 h-auto lg:h-[23rem]"
            >
              <img
                src={item.image[0]}
                alt={item.name}
                className="object-cover w-full h-40 sm:h-48 lg:h-52"
              />
              <h1 className="mt-2 sm:mt-3 ml-2 sm:ml-3 font-semibold text-sm sm:text-base">
                {item.name}
              </h1>
              <p className="ml-2 sm:ml-3 text-sm sm:text-base">
                {item.rating}⭐
              </p>
              <Link href={`/product/${item.id}`}>
                <button className="text-center py-1 sm:py-2 mt-3 sm:mt-4 px-3 w-full sm:w-auto sm:ml-9 rounded-full border hover:border-yellow-400 hover:bg-yellow-200 text-sm sm:text-base">
                  See details
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
