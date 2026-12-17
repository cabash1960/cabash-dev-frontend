import { useState } from "react";
import { NavLink } from "react-router";
import { FaBars, FaLaptopCode, FaTimes } from "react-icons/fa";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact" },
] as const;

const linkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "transition-colors duration-200 hover:text-indigo-300",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300",
    isActive ? "font-semibold text-indigo-300" : "text-zinc-300",
  ].join(" ");

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const close = () => setIsMenuOpen(false);

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink
          to="/"
          onClick={close}
          className="flex items-center gap-2 text-lg font-bold text-zinc-50
                     focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
        >
          <FaLaptopCode
            aria-hidden="true"
            className="text-xl text-indigo-400"
          />
          <span>CabashDev</span>
        </NavLink>

        {/* Desktop */}
        <div className="hidden items-center gap-6 text-sm md:flex">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="text-xl text-indigo-400 md:hidden
                     focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu: height animates open and closed */}
      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={[
          "grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none md:hidden",
          isMenuOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-1 border-t border-zinc-800 px-6 py-4 text-center">
            {LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={close}
                className={(state) =>
                  `block rounded-lg py-2 ${linkClass(state)}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
