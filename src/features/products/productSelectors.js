import { createSelector } from "@reduxjs/toolkit";
import { selectAllProducts } from "./productSlice";

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state, searchTerm) => searchTerm,
    (state, searchTerm, category) => category,
    (state, searchTerm, category, sortBy) => sortBy,
  ],
  (products, searchTerm, category, sortBy) => {
    let filtered = [...products];

    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (category && category !== "all") {
      filtered = filtered.filter(
        (product) => product.category === category
      );
    }

    if (sortBy === "low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return filtered;
  }
);