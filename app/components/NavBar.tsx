import { NavLink } from "react-router";
import { FaLaptopCode, FaTimes } from "react-icons/fa";
import { useState } from "react";
import { FaBars } from "react-icons/fa6";
export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const base = "transition hover:text-blue-400";
  const active = "text-blue-400 font-semibold";

  return (
    <nav className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink
          to={"/"}
          className="flex items-center gap-2 text-lg font-bold text-blue-300"
        >
          <FaLaptopCode className="text-blue-400 text-xl" />
          <span>CabashDev</span>
        </NavLink>

        {/*Desktop Nav*/}
        <div className="hidden md:flex items-center gap-6">
          <div className=" space-x-4 text-sm text-gray-300">
            <NavLink
              to={"/"}
              className={({ isActive }) => (isActive ? active : base)}
            >
              Home
            </NavLink>
            <NavLink
              to={"/projects"}
              className={({ isActive }) => (isActive ? active : base)}
            >
              Projects
            </NavLink>
            <NavLink
              to={"/about"}
              className={({ isActive }) => (isActive ? active : base)}
            >
              About
            </NavLink>
            <NavLink
              to={"/blogs"}
              className={({ isActive }) => (isActive ? active : base)}
            >
              Blogs
            </NavLink>
            <NavLink
              to={"/contact"}
              className={({ isActive }) => (isActive ? active : base)}
            >
              Contact
            </NavLink>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-blue-400 text-xl cursor-pointer"
            title="Menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {/*MObile Nav*/}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-4 space-y-2 space-x-4 text-center">
          <NavLink
            to={"/"}
            className={({ isActive }) => (isActive ? active : base)}
          >
            Home
          </NavLink>
          <NavLink
            to={"/projects"}
            className={({ isActive }) => (isActive ? active : base)}
            onClick={() => setIsMenuOpen(false)}
          >
            Projects
          </NavLink>
          <NavLink
            to={"/about"}
            className={({ isActive }) => (isActive ? active : base)}
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to={"/blogs"}
            className={({ isActive }) => (isActive ? active : base)}
            onClick={() => setIsMenuOpen(false)}
          >
            Blogs
          </NavLink>
          <NavLink
            to={"/contact"}
            className={({ isActive }) => (isActive ? active : base)}
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
}
