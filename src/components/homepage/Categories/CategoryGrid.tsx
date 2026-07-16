import React from "react";
import { CategoryCard } from "./CategoryCard";
import { categoriesData } from "./category.data";

export const CategoryGrid: React.FC = () => {
  return (
    <div className="max-w-frame mx-auto flex flex-wrap items-center justify-center md:justify-between px-4 xl:px-0 gap-y-4 md:gap-y-0 gap-x-6 md:gap-x-8">
      {categoriesData.map((category) => (
        <CategoryCard
          key={category.id}
          name={category.name}
        />
      ))}
    </div>
  );
};
