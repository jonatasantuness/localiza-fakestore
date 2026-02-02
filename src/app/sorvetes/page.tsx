import { Metadata } from "next";
import ProductsPage from "./ProductsPage";

export const metadata: Metadata = {
  title: "Sorvetes | Localiza Store",
  description:
    "Descubra nossa seleção de produtos premium com os melhores preços e qualidade.",
  keywords: "produtos, sorvetes, loja online, qualidade",
};

export default function Page() {
  return <ProductsPage />;
}
