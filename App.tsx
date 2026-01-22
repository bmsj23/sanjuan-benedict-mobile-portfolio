import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider } from "./src/context/ThemeContext";
import PortfolioScreen from "./src/screens/PortfolioScreen";

// main app component
// wraps the app with safeareaprovider and themeprovider
export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <PortfolioScreen />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
