"use client";
import SizeChart from "@/components/SizeChart";
import { useCart } from "@/context/context";
import { shorted } from "@/lib/assets";
import Image from "next/image";
import * as React from "react";
import { FiMapPin } from "react-icons/fi";

const Details = ({ params }) => {
  const { id } = React.use(params);
  const product = shorted.find((product) => product.id === id);
  const [deliveryLocation, setDeliveryLocation] = React.useState("");
  const { addToCart } = useCart();
  // Fetch user location based on IP
  React.useEffect(() => {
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

  if (!product) return <p>Product not found.</p>;
  const images = Array.isArray(product.image) ? product.image : [product.image];
  const [mainImage, setMainImage] = React.useState(images[0]);
  const sizes = Array.isArray(product.sizes) ? product.sizes : [product.sizes];
  const [selectSize, setSelectSize] = React.useState("");

  return (
    <div className="mt-4 md:mt-8 lg:mt-10 px-4 sm:px-6 lg:px-8">
      <h1 className="border-y-2 text-lg sm:text-xl lg:text-2xl border-yellow-400 py-3 sm:py-4 text-center font-bold">
        {product.name}
      </h1>

      <div className="mt-6 lg:mt-10 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[500px_500px_1fr] gap-6 lg:gap-8">
        {/* Product Images Section */}
        <div className="w-full">
          <div className="flex flex-col sm:flex-row gap-4 lg:gap-3">
            {/* Thumbnail Images */}
            <div className="flex sm:flex-row lg:flex-col gap-2 sm:gap-3 order-2 sm:order-1">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setMainImage(img)}
                  className={`p-1  rounded-lg border-2 transition-all ${
                    mainImage === img ? "border-yellow-400" : "border-gray-700"
                  }`}
                >
                  <Image
                    className="rounded-lg object-cover"
                    alt={`Product thumbnail ${index + 1}`}
                    src={img}
                    width={80}
                    height={80}
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="order-1 sm:order-2 flex-1">
              <div className="relative w-full aspect-square max-w-full">
                <Image
                  className="rounded-lg  object-cover"
                  alt="Main product image"
                  src={mainImage}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="w-full">
          <div className="flex flex-col text-base sm:text-lg lg:text-xl ml-0 lg:ml-5">
            <h1 className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed">
              {product.description}
            </h1>

            {/* Ratings and Size Selection */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4 sm:mt-5">
              <p className="text-yellow-500 text-sm sm:text-base">
                Ratings : <span className="text-white">{product.rating}⭐</span>
              </p>

              <div className="flex items-center gap-4">
                <select
                  value={selectSize}
                  className="w-20 sm:w-24 border rounded-lg bg-black text-sm sm:text-base py-1 px-2"
                  onChange={(e) => setSelectSize(e.target.value)}
                >
                  <option value="">Select</option>
                  {sizes.map((size, index) => (
                    <option key={index} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                <SizeChart />
              </div>
            </div>

            {/* Pricing */}
            <div className="flex flex-col sm:flex-row justify-between gap-3 mt-4 sm:mt-5">
              <h1 className="text-sm sm:text-base">
                Base Price :{" "}
                <span className="font-semibold">${product.price}</span>
              </h1>
              <h1 className="text-sm sm:text-base">
                Discounted :{" "}
                <span className="font-semibold">{product.discount}%</span>
              </h1>
            </div>

            {/* Delivery Information */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4 sm:mt-5 border p-4 sm:p-5 rounded-lg">
              <div className="flex items-center gap-2 sm:gap-3">
                <FiMapPin className="text-lg sm:text-xl" />
                <div className="flex flex-col">
                  <p className="text-sm sm:text-base">Deliver to</p>
                  <h1 className="font-semibold text-yellow-400 text-sm sm:text-base">
                    {deliveryLocation}
                  </h1>
                </div>
              </div>

              <button
                onClick={() => addToCart(product, selectSize)}
                disabled={!selectSize}
                className={`text-center py-2 sm:py-1 px-4 sm:px-3 rounded-full border hover:shadow-2xl transition-all text-sm sm:text-base mt-2 sm:mt-0 w-full sm:w-auto ${
                  selectSize
                    ? "border-yellow-400 text-yellow-400 hover:border-yellow-400 cursor-pointer"
                    : "border-gray-600 text-gray-600 cursor-not-allowed"
                }`}
              >
                {selectSize ? "Add to Cart" : "Select Size"}
              </button>
            </div>

            {/* Action Buttons for Mobile */}
            <div className="flex gap-3 mt-6 sm:hidden">
              <button className="flex-1 text-center py-3 px-4 rounded-full bg-yellow-400 text-black font-semibold hover:bg-yellow-500 transition-all">
                Buy Now
              </button>
              <button
                onClick={() => addToCart(product, selectSize)}
                disabled={!selectSize}
                className={`flex-1 text-center py-3 px-4 rounded-full border font-semibold transition-all ${
                  selectSize
                    ? "border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                    : "border-gray-600 text-gray-600 cursor-not-allowed"
                }`}
              >
                {selectSize ? "Add to Cart" : "Select Size"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
