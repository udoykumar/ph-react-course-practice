import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// import { createBrowserRouter, RouterProvider } from "react-router";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <div>hello from react router</div>,
//   },
//   {
//     path: "about",
//     element: <div>about</div>,
//   },
//   {
//     path: "contact",
//     element: <div>all my contact here</div>,
//   },
// ]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
