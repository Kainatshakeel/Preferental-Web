// theme.js
import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    brand: {
      50: "#f5f5f5",
      100: "#e0e0e0",
      200: "#c6c6c6",
      300: "#a0a0a0",
      400: "#707070",
      500: "#424242",
      600: "#333333",
      700: "#1a1a1a",
      800: "#0a0a0a",
      900: "#000000",
    },
  },

  textStyles: {
    primary: {
      fontFamily: "lato",
    },
    secondary: {
      fontFamily: "Font Secondary",
    },
  },
  // Add other customizations here
});

export default theme;
