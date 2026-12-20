import type { JSX } from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";

export default function RootLayout(): JSX.Element {
  return (
    <>
      <Navbar />
      <main className="flex flex-col min-h-screen bg-secondary">
        <Outlet />
      </main>
    </>
  );
}
