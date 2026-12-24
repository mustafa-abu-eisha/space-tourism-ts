import { createBrowserRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "destination/:name?", lazy: () => import("./pages/Destination") },
      { path: "crew/:name?", lazy: () => import("./pages/Crew") },
      { path: "technology/:name?", lazy: () => import("./pages/Technology") },
    ],
  },
]);
