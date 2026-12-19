import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-base-200 dark:border-slate-800 bg-base-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-10">
        {/* 2 columns on mobile (2x2 grid for 4 sections), 4 columns on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Section 1 */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Explore
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link to="/" className="hover:text-pink-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-pink-500 transition-colors">
                  All Books &amp; Courses
                </Link>
              </li>
              <li>
                <Link to="/library" className="hover:text-pink-500 transition-colors">
                  My Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Categories
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link to="/courses?category=Free" className="hover:text-pink-500 transition-colors">
                  Free Books
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Programming" className="hover:text-pink-500 transition-colors">
                  Programming
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Science" className="hover:text-pink-500 transition-colors">
                  Science
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Literature" className="hover:text-pink-500 transition-colors">
                  Literature
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Company
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-pink-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-pink-500 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-pink-500 transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Bookish
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Curated online bookstore and digital learning hub built for curious readers.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <Link
                to="/courses"
                aria-label="Browse catalog"
                className="p-2 rounded-full bg-base-200 dark:bg-slate-800 hover:bg-pink-500 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
              </Link>
              <Link
                to="/contact"
                aria-label="Contact support"
                className="p-2 rounded-full bg-base-200 dark:bg-slate-800 hover:bg-pink-500 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-base-200 dark:border-slate-800 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Bookish. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
