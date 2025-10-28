import Footer from "@/components/Footer";
import RecommendationModel from "@/components/RecommendationModel";
import ShoppingList from "@/components/ShoppingList";
import TopSellingWears from "@/components/TopSellingWears";
import React from "react";

const Home = () => {
  return (
    <div>
      <ShoppingList />
      <TopSellingWears />
      <RecommendationModel />
    </div>
  );
};

export default Home;
