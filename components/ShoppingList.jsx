import { shorted } from "@/lib/assets";
import CategoryCard from "./CategoryCard";

const ShoppingList = () => {
  const categories = [...new Set(shorted.map((item) => item.category))];
  const grouped = shorted.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mt-5">
        {categories.map((cat, index) => {
          // Get all products in this category
          const categoryProducts = grouped[cat];

          // Get the first image from each product (limit to 4 products)
          const categoryImages = categoryProducts
            .slice(0, 4) // Take only first 4 products
            .map((product) => {
              // Get the first image from each product
              if (Array.isArray(product.image)) {
                return product.image[0]; // First image from array
              } else {
                return product.image; // Single image
              }
            });

          return (
            <div key={index}>
              <CategoryCard name={cat} image={categoryImages} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ShoppingList;
