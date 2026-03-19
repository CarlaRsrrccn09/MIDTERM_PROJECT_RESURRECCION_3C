import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-14 py-6 bg-white/90 backdrop-blur">
      <h1 className="text-3xl font-bold font-dancing">Carla.</h1>

      <nav>
        <ul className="flex gap-8">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-black border-b-2 border-[#f0e5d0] pb-1"
                    : "text-black/70 hover:text-black"
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-black border-b-2 border-[#f0e5d0] pb-1"
                    : "text-black/70 hover:text-black"
                }`
              }
            >
              About Me
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/skills"
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-black border-b-2 border-[#f0e5d0] pb-1"
                    : "text-black/70 hover:text-black"
                }`
              }
            >
              Skills
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-black border-b-2 border-[#f0e5d0] pb-1"
                    : "text-black/70 hover:text-black"
                }`
              }
            >
              Projects
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
