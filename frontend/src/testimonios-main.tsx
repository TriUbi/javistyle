import React from "react";
import { createRoot } from "react-dom/client";
import Testimonios from "./pages/Testimonios";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode><Testimonios /></React.StrictMode>
);
