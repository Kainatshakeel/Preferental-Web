import React from "react";
import { createRoot } from "react-dom/client";
import { extendTheme } from "@chakra-ui/react";
import App from "./App.jsx";

import { ChakraProvider } from "@chakra-ui/react";
import "./index.css";

// import { Provider } from "react-redux";
// import Store from "./redux/store/store.js";
//import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

//const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChakraProvider>
      <App />
    </ChakraProvider>

    {/* <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider> */}
  </React.StrictMode>
);
