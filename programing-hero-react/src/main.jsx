import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Module-43/components/Root/Root.jsx";
import Home from "./Module-43/components/Home/Home.jsx";
import Mobiles from "./Module-43/components/Mobiles/Mobiles.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "mobiles",
        Component: Mobiles,
      },
    ],
  },
  {
    path: "about",
    element: <div>welcome to about</div>,
  },
  {
    path: "blogs",
    element: <div>welcome to blogs</div>,
  },
  {
    path: "contact",
    element: <div>welcome to contact</div>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
