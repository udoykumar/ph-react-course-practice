import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";
import Root from "./component/Root/Root";
import Home from "./component/Home/Home";
import Mobiles from "./component/Mobiles/Mobiles";
import Loptop from "./component/Laptop/Loptop";
import Users from "./component/Users/Users";
import Users2 from "./component/Users2/Users2";
import UserDetails from "./component/UserDetails/UserDetails";
import Posts from "./component/Posts/Posts";
import PostDetails from "./component/PostDetails/PostDetails";

const usersPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      {
        path: "mobiles",
        Component: Mobiles,
      },
      {
        path: "laptop",
        Component: Loptop,
      },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users,
      },
      {
        path: "users2",
        element: (
          <Suspense fallback={<span>loading...</span>}>
            <Users2 usersPromise={usersPromise} />
          </Suspense>
        ),
      },
      {
        path: "users/:userId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails,
      },
      {
        path: "posts",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Posts,
      },
      {
        path: "posts/:postsId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.postsId}`),
        Component: PostDetails,
      },
    ],
  },
  {
    path: "about",
    element: <div>about me</div>,
  },
  {
    path: "blog",
    element: <div>blog page</div>,
  },
  {
    path: "contact",
    element: <div>contact page</div>,
  },
  {
    path: "app",
    Component: App,
  },
  {
    path: "*",
    element: <h3>not found : 404 status</h3>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
