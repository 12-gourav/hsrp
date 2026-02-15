import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/sass/index.scss";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ConfigProvider } from "antd";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "rgb(0, 111, 209)", // Green theme
            borderRadius: 8,
          },
        }}
      >
        <Toaster />
        <App />
      </ConfigProvider>
    </BrowserRouter>
  </StrictMode>,
);
