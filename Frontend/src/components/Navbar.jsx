import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    closeMobileMenu();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/courses?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/courses");
    }
  };

  const navLinkClass = ({ isActive }) =>
    isActive ? "text-pink-500 font-semibold" : "hover:text-pink-500";

  const navItems = (
    <>
      <li>
        <NavLink to="/" className={navLinkClass} onClick={closeMobileMenu}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/courses" className={navLinkClass} onClick={closeMobileMenu}>
          Courses
        </NavLink>
      </li>
      {isAuthenticated && (
        <li>
          <NavLink to="/library" className={navLinkClass} onClick={closeMobileMenu}>
            My Library
          </NavLink>
        </li>
      )}
      <li>
        <NavLink to="/about" className={navLinkClass} onClick={closeMobileMenu}>
          About
        </NavLink>
      </li>
      <li>
        <NavLink to="/contact" className={navLinkClass} onClick={closeMobileMenu}>
          Contact
        </NavLink>
      </li>
    </>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        sticky
          ? "shadow-md bg-base-200/95 dark:bg-slate-800/95 backdrop-blur"
          : "bg-white/95 dark:bg-slate-900/95 backdrop-blur"
      } dark:text-white`}
    >
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-3 sm:px-4">
        <div className="navbar px-0 min-h-[3.75rem]">
          <div className="navbar-start gap-1">
            <div className="dropdown">
              <button
                type="button"
                aria-label="Open navigation menu"
                tabIndex={0}
                className="btn btn-ghost btn-sm px-2 lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </button>
              <div
                tabIndex={0}
                className="dropdown-content mt-3 z-[60] p-3 shadow-lg bg-base-100 dark:bg-slate-800 rounded-box w-64 border border-base-200 dark:border-slate-700"
              >
                <form onSubmit={handleSearchSubmit} className="mb-2">
                  <label className="px-2.5 py-1.5 border border-slate-300 dark:border-slate-600 rounded-md flex items-center gap-2 bg-white dark:bg-slate-900">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="grow outline-none bg-transparent text-sm min-w-0 dark:text-white"
                      placeholder="Search books..."
                      aria-label="Mobile search books"
                    />
                    <button
                      type="submit"
                      aria-label="Submit mobile search"
                      className="opacity-70 hover:opacity-100 cursor-pointer shrink-0"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path
                          fillRule="evenodd"
                          d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </label>
                </form>
                <ul className="menu menu-sm p-0 gap-1">{navItems}</ul>
              </div>
            </div>

            <Link to="/" className="flex items-center gap-1.5 sm:gap-2 text-lg sm:text-2xl font-bold shrink-0">
              <img
                src="/logo2croped.png"
                alt="Bookish logo"
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-md object-cover"
              />
              <span>
                Book<span className="text-pink-500">ish</span>
              </span>
            </Link>
          </div>

          <div className="navbar-end gap-1.5 sm:gap-3">
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1 gap-1">{navItems}</ul>
            </div>

            <form onSubmit={handleSearchSubmit} className="hidden md:block">
              <label className="px-3 py-1.5 border border-slate-300 dark:border-slate-600 rounded-md flex items-center gap-2 bg-white dark:bg-slate-800">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="grow outline-none bg-transparent text-sm w-36 lg:w-44 dark:text-white"
                  placeholder="Search books..."
                  aria-label="Search books"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </label>
            </form>

            <button
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="btn btn-ghost btn-circle btn-sm"
            >
              {theme === "dark" ? (
                <svg
                  className="fill-current w-5 h-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                </svg>
              ) : (
                <svg
                  className="fill-current w-5 h-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                </svg>
              )}
            </button>

            {isAuthenticated ? (
              <Logout />
            ) : (
              <div>
                <button
                  type="button"
                  className="bg-slate-900 dark:bg-pink-500 text-white px-3 sm:px-4 py-1.5 rounded-md hover:bg-slate-700 dark:hover:bg-pink-600 duration-200 cursor-pointer text-xs sm:text-sm font-medium shrink-0"
                  onClick={() => document.getElementById("my_modal_3")?.showModal()}
                >
                  Login
                </button>
                <Login />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
