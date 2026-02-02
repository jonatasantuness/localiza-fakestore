import { Metadata } from "next";
import ProductDetailsPage from "./ProductDetailsPage";

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = params.id;

  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const product = await response.json();

    return {
      title: `${product.title} | Localiza Store`,
      description: product.description,
      keywords: `${product.category}, produto, loja online`,
      openGraph: {
        title: product.title,
        description: product.description,
        images: [product.image],
      },
    };
  } catch {
    return {
      title: "Produto | Localiza Store",
      description: "Detalhes do produto na Localiza Store",
    };
  }
}

export default function Page({ params }: Props) {
  return <ProductDetailsPage productId={params.id} />;
}
