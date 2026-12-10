import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import ConfigError from "./components/ConfigError";
import { AuthProvider } from "./context/AuthContext";
import { missingSettings } from "./firebase";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {missingSettings.length > 0 ? (
      <ConfigError missing={missingSettings} />
    ) : (
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    )}
  </React.StrictMode>
);
