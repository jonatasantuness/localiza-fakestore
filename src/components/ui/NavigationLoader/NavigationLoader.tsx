"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PageLoading } from "../PageLoading";

export function NavigationLoader() {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(false);
  }, [pathname]);

  // Expor função para ativar loading
  useEffect(() => {
    const handleNavigationStart = () => setIsLoading(true);

    // Adicionar ao window para uso global
    window.startNavigationLoading = handleNavigationStart;

    return () => {
      delete window.startNavigationLoading;
    };
  }, []);

  if (!isLoading) return null;

  return <PageLoading />;
}
