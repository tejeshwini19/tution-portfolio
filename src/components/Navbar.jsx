import { NavLink } from "react-router-dom";
import { useState } from "react";
import theme from "../theme/theme";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const base =
    "px-3 py-2 rounded transition-all duration-200 hover:bg-green-50";

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur bg-white/60 shadow-sm"
      style={{ borderBottom: `3px solid ${theme.colors.primaryLight}` }}
    >
      <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
        <NavLink className="font-bold text-2xl" to="/">
          Kalika Academy
        </NavLink>

        <nav className="hidden md:flex gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${base} ${isActive ? "text-green-600 font-semibold" : ""}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `${base} ${isActive ? "text-green-600 font-semibold" : ""}`
            }
          >
            Courses
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${base} ${isActive ? "text-green-600 font-semibold" : ""}`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* hamburger */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setOpen(!open)}
        >
          <span className="w-6 h-0.5 bg-black" />
          <span className="w-6 h-0.5 bg-black" />
          <span className="w-6 h-0.5 bg-black" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t animate-fade-in">
          <div className="flex flex-col p-4 gap-3">
            <NavLink onClick={() => setOpen(false)} to="/">
              Home
            </NavLink>
            <NavLink onClick={() => setOpen(false)} to="/courses">
              Courses
            </NavLink>
            <NavLink onClick={() => setOpen(false)} to="/contact">
              Contact
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
