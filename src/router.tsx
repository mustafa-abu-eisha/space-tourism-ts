import { createBrowserRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home/Home";
import NotFound from "./pages/NotFound/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      {
        path: "destination/:name?",
        lazy: () => import("./pages/Destination"),
        errorElement: <NotFound pageName="destination" />,
      },
      {
        path: "crew/:name?",
        lazy: () => import("./pages/Crew"),
        errorElement: <NotFound pageName="crew" />,
      },
      {
        path: "technology/:name?",
        lazy: () => import("./pages/Technology"),
        errorElement: <NotFound pageName="technology" />,
      },
      { path: "*", element: <NotFound pageName="home" /> },
    ],
  },
]);
