import type { AppProps } from "next/app";
import { useEffect } from "react";
import { Provider, useSelector } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor, RootState } from "../store/store";
import "../styles/global.css";

function DarkModeSync({ children }: { children: React.ReactNode }) {
  const darkMode = useSelector((s: RootState) => s.preferences.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return <>{children}</>;
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <DarkModeSync>
          <Component {...pageProps} />
        </DarkModeSync>
      </PersistGate>
    </Provider>
  );
}
