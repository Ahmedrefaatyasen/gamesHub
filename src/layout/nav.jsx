import React from "react";
import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `block rounded-md px-1 py-2 text-xs font-bold transition-colors sm:px-3 sm:text-sm ${
    isActive
      ? "bg-cyan-400 text-slate-950"
      : "text-slate-200 hover:bg-slate-700 hover:text-white"
  }`;

const Nav = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700 bg-slate-900 text-slate-100 shadow-md">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-0">
        <NavLink
          to="/home"
          className="text-xl font-black text-white sm:text-2xl"
        >
          Games<span className="text-cyan-400">Hub</span>
        </NavLink>
        <nav aria-label="Main navigation" className="w-full sm:w-auto">
          <ul className="grid grid-cols-5 items-center gap-1 text-center sm:flex sm:gap-2">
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
