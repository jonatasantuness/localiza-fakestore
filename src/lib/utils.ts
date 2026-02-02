export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const formatCategory = (category: string): string => {
  if (!category) return "";
  return category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
};
