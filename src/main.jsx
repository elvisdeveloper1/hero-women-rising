import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import AuthModalProvider from "./components/auth/AuthModalProvider.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import SiteProvider from "./context/SiteProvider.jsx";
import ToastProvider from "./context/ToastContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <SiteProvider>
        <ToastProvider>
          <AuthProvider>
            <AuthModalProvider>
              <App />
            </AuthModalProvider>
          </AuthProvider>
        </ToastProvider>
      </SiteProvider>
    </BrowserRouter>
  </StrictMode>,
);
