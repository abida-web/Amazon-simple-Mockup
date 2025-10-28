import { shorted } from "@/lib/assets";
import Link from "next/link";
import React from "react";

const TopSellingWears = () => {
  const onlyBestSellers = shorted.filter((item) => item.bestseller);
  return (
    <div className="mt-10">
      <h1 className="text-4xl font-semibold">Top Selling Wears</h1>
      <div className="lg:flex-row flex md:flex-row xm:flex-col flex-col gap-5">
        {onlyBestSellers.map((item) => (
          <div
            key={item.id}
            className="bg-white h-[23rem] relative w-[15rem] mt-5 text-black flex flex-col p-5 border-2 border-yellow-400"
          >
            {item.bestseller && (
              <p className=" absolute -top-2 -right-2 py-1 px-2 rounded-full bg-yellow-400 ">
                Best Seller
              </p>
            )}
            <img
              src={item.image[0]}
              alt={item.name}
              className="object-cover h-52 w-full"
            />
            <h1 className="mt-3 ml-3 font-semibold">{item.name}</h1>
            <p className="ml-3">{item.rating}⭐</p>
            <Link href={`/product/${item.id}`}>
              <button className="text-center py-1 mt-4 px-3 ml-9 rounded-full border hover:border-yellow-400 hover:bg-yellow-200">
                See details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopSellingWears;
