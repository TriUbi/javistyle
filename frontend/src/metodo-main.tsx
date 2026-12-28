import React from "react";
import { createRoot } from "react-dom/client";
import Metodo from "./pages/Metodo";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode><Metodo /></React.StrictMode>
);
