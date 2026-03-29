import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-obsidian-950 noise">
      <Navbar currentPath={pathname} />
      <Outlet />
    </div>
  );
}
