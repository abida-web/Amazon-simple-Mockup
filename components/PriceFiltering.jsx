"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function PriceFiltering({ filtered, onFilterChange }) {
  const [selectedprice, setSelectedprice] = React.useState("");

  const handlePriceSelect = (priceRange) => {
    setSelectedprice(priceRange);

    // Filter immediately when selection changes
    const filteredItems = filtered.filter((item) => {
      const price = item.price;
      const priceMatch =
        !priceRange ||
        (priceRange === "low" && price < 1000) ||
        (priceRange === "mid" && price >= 4000) ||
        (priceRange === "high" && price >= 5000);
      return priceMatch;
    });

    // Call onFilterChange with the filtered results
    if (onFilterChange) {
      onFilterChange(filteredItems);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          sort by:{selectedprice ? selectedprice : "All"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Price Ranges</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={selectedprice === ""}
          onCheckedChange={() => handlePriceSelect("")}
        >
          All Prices
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={selectedprice === "low"}
          onCheckedChange={() => handlePriceSelect("low")}
        >
          Low (under $1000)
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={selectedprice === "mid"}
          onCheckedChange={() => handlePriceSelect("mid")}
        >
          Mid ($4000+)
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={selectedprice === "high"}
          onCheckedChange={() => handlePriceSelect("high")}
        >
          High ($5000+)
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
