import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// import App from "./challange.jsx";
import App from "./App";
// import Header from "./header.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
