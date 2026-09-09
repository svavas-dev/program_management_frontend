// @/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "@/App";
import "@/index.css";
// Suppress non-error console logs in production so only actionable errors and warnings appear in DevTools
if (import.meta.env.PROD || (typeof process !== 'undefined' && process.env?.NODE_ENV === 'production')) {
  console.log = () => {};
  console.info = () => {};
  console.debug = () => {};
  console.trace = () => {};
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
