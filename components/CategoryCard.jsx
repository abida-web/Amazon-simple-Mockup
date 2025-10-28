"use client";
import { useRouter } from "next/navigation";
import React from "react";

const CategoryCard = ({ name, image }) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/category/${name}`)}
      className="flex flex-col bg-white text-black w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-[25rem] gap-3 sm:gap-4 md:gap-5 mt-5 sm:mt-8 lg:mt-10 h-auto min-h-[20rem] sm:min-h-[25rem] lg:h-[30rem] p-4 sm:p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
    >
      <h1 className="text-center text-lg sm:text-xl font-semibold">{name}</h1>

      {/* Image grid container */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
        {Array.isArray(image) ? (
          // If image is an array, map through all images
          image.map((img, index) => (
            <img
              key={index}
              src={img}
              className="w-[45%] max-w-[8rem] sm:max-w-[9rem] lg:max-w-[10rem] h-auto aspect-square object-cover rounded"
              alt={`${name} ${index + 1}`}
            />
          ))
        ) : (
          // If image is a single string, still display it
          <img
            src={image}
            className="w-full max-w-[10rem] sm:max-w-[12rem] lg:w-[13rem] h-auto aspect-square object-contain mx-auto"
            alt={name}
          />
        )}
      </div>
    </div>
  );
};

export default CategoryCard;
