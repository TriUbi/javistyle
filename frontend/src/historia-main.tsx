import React from "react";
import { createRoot } from "react-dom/client";
import Historia from "./pages/Historia";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode><Historia /></React.StrictMode>
);
