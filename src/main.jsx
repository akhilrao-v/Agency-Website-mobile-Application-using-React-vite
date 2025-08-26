import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// 1) Bootstrap CSS + JS (bundle includes Popper)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// 2) Your global SCSS
import "./styles/main.scss";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
