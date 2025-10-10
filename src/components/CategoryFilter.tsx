"use client";

interface Props {
  categories: (string | { name?: string })[]; // safer, avoids 'any'
  onSelect: (category: string) => void;
}

export default function CategoryFilter({ categories, onSelect }: Props) {
  return (
    <select
      onChange={(e) => onSelect(e.target.value)}
      className="border rounded-lg p-2 mb-6 bg-gray-100"
    >
      <option value="">All Categories</option>
      {categories.map((cat, index) => {
        const categoryName =
          typeof cat === "string" ? cat : cat.name || JSON.stringify(cat);
        return (
          <option key={`${categoryName}-${index}`} value={categoryName}>
            {categoryName}
          </option>
        );
      })}
    </select>
  );
}
