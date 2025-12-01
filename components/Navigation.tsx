"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";

export default function Navigation() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/movies", label: "All Movies" },
    { href: "/genres", label: "Genres" },
    { href: "/top-rated", label: "Top Rated" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-white/95 dark:from-black dark:via-black/95 via-white/90 to-transparent backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <div className="flex items-center space-x-4 md:space-x-8">
            <Link
              href="/"
              className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white hover:text-red-600 dark:hover:text-red-600 transition-colors duration-300"
            >
              <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
                MovieDB
              </span>
            </Link>
            <div className="hidden md:flex space-x-1 lg:space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm lg:text-base font-medium transition-all duration-300 ${
                    pathname === link.href
                      ? "text-white dark:text-white bg-red-600 dark:bg-red-600/20 border border-red-600 dark:border-red-600/50 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-red-600/10 dark:hover:bg-red-600/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={toggleTheme}
              className="text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-600 transition-colors duration-300"
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
            <Link
              href="/movies"
              className="px-3 py-2 md:px-4 md:py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-sm md:text-base transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-red-600/20"
            >
              Browse
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

