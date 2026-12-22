import { createBrowserRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home/Home";
// import Destination from "./pages/Destination/Destination";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "destination/:name?", lazy: () => import("./pages/Destination") },
    ],
  },
]);
