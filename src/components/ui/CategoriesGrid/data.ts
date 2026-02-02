import { PhoneAndroid, Diamond, Man, Woman } from "@mui/icons-material";
import { api } from "@/features/products/services/api";

interface CategoryWithIcon {
  name: string;
  displayName: string;
  icon: React.ComponentType;
  description: string;
}

const categoryIcons: Record<string, CategoryWithIcon> = {
  electronics: {
    name: "electronics",
    displayName: "Eletrônicos",
    icon: PhoneAndroid,
    description: "Tecnologia e gadgets modernos",
  },
  jewelery: {
    name: "jewelery",
    displayName: "Joias",
    icon: Diamond,
    description: "Acessórios elegantes e sofisticados",
  },
  "men's clothing": {
    name: "men's clothing",
    displayName: "Moda Masculina",
    icon: Man,
    description: "Roupas e acessórios masculinos",
  },
  "women's clothing": {
    name: "women's clothing",
    displayName: "Moda Feminina",
    icon: Woman,
    description: "Roupas e acessórios femininos",
  },
};

export const getCategoriesWithIcons = async (): Promise<CategoryWithIcon[]> => {
  const categories = await api.products.getCategories();
  return categories.map(
    (category) =>
      categoryIcons[category] || {
        name: category,
        displayName: category,
        icon: PhoneAndroid,
        description: "Produtos diversos",
      },
  );
};
