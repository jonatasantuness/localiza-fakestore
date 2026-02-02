import { PageLoading } from "@/components/ui/PageLoading";

export default function Loading() {
  return (
    <PageLoading
      message="Carregando produto..."
      testId="product-details-loading"
    />
  );
}
