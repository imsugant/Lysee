import React from "react";
import { CategoryGrid } from "./CategoryGrid";

const Categories = () => {
  return (
    <section className="bg-black py-8 md:py-10 border-y border-white/5" id="categories-section">
      <CategoryGrid />
    </section>
  );
};

export default Categories;
