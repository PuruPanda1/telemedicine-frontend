import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider, extendTheme, ColorModeScript } from "@chakra-ui/react";
import App from "./App.jsx";
import "./styles/globals.css";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  fonts: {
    heading: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    body: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  },
  colors: {
    brand: {
      50: "#eff6ff",
      100: "#dbeafe",
      500: "#2563eb",
      600: "#1d4ed8",
      700: "#1e40af",
    },
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: "9999px",
        fontWeight: "600",
      },
    },
    Card: {
      baseStyle: {
        borderRadius: "2xl",
        boxShadow: "md",
      },
    },
  },
});

// Ensure Tailwind 'class' dark mode and Chakra start in dark by default
try {
  // Persist Chakra's color mode so ColorModeScript picks it up
  localStorage.setItem('chakra-ui-color-mode', 'dark');
} catch (e) {
  // ignore if localStorage is unavailable
}
document.documentElement.classList.add('dark');

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* ColorModeScript ensures the initial color mode is applied during hydration */}
    <ColorModeScript initialColorMode={theme.config.initialColorMode} />
    <ChakraProvider theme={theme}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ChakraProvider>
  </React.StrictMode>
);
