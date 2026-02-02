declare global {
  interface Window {
    startNavigationLoading?: () => void;
  }
}

export {};