import { render, RenderOptions } from "@testing-library/react";
import { ReactElement, ReactNode } from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { TestQueryProvider } from "./test-query-provider";
import { TestThemeProvider } from "./test-theme-provider";
import cartReducer from "../../store/slices/cartSlice";
import type { RootState } from "../../store";

interface ExtendedRenderOptions extends Omit<RenderOptions, "wrapper"> {
  preloadedState?: Partial<RootState>;
}

const createTestStore = (preloadedState?: Partial<RootState>) => {
  return configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: preloadedState as RootState,
  });
};

const AllTheProviders = ({
  children,
  preloadedState,
}: {
  children: ReactNode;
  preloadedState?: Partial<RootState>;
}) => {
  const store = createTestStore(preloadedState);

  return (
    <Provider store={store}>
      <TestThemeProvider>
        <TestQueryProvider>{children}</TestQueryProvider>
      </TestThemeProvider>
    </Provider>
  );
};

const customRender = (
  ui: ReactElement,
  { preloadedState, ...options }: ExtendedRenderOptions = {},
) => {
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <AllTheProviders preloadedState={preloadedState}>
      {children}
    </AllTheProviders>
  );

  return render(ui, { wrapper: Wrapper, ...options });
};

export * from "@testing-library/react";
export { customRender as render };
