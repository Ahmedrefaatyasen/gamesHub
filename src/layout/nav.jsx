import React from "react";
import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-bold transition-colors ${
    isActive
      ? "bg-cyan-400 text-slate-950"
      : "text-slate-200 hover:bg-slate-700 hover:text-white"
  }`;

const Nav = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700 bg-slate-900 text-slate-100 shadow-md">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <NavLink
          to="/home"
          className="text-xl font-black text-white sm:text-2xl"
        >
          Games<span className="text-cyan-400">Hub</span>
        </NavLink>
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 sm:gap-2">
            <li>
              <NavLink to="/home" className={linkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={linkClass}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/games" className={linkClass}>
                Games
              </NavLink>
            </li>
            <li>
              <NavLink to="/register" className={linkClass}>
                Register
              </NavLink>
            </li>
            <li>
              <NavLink to="/signup" className={linkClass}>
                Sign in
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
