/**
 * Application Entry Point
 *
 * Bootstraps the React application by mounting the root <App /> component
 * inside a BrowserRouter for client-side routing. React.StrictMode is enabled
 * to surface potential issues during development.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
