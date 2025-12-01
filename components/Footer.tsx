import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-red-900/30 mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-4">
              MovieDB
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
              Discover and explore the top 250 movies of all time. Find your
              next favorite film with our comprehensive movie directory.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm sm:text-base">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/movies"
                  className="text-sm sm:text-base text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-600 transition-colors duration-300"
                >
                  All Movies
                </Link>
              </li>
              <li>
                <Link
                  href="/genres"
                  className="text-sm sm:text-base text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-600 transition-colors duration-300"
                >
                  Browse by Genre
                </Link>
              </li>
              <li>
                <Link
                  href="/top-rated"
                  className="text-sm sm:text-base text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-600 transition-colors duration-300"
                >
                  Top Rated
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm sm:text-base">
              About
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                  Dataset: Top 250 Movies
                </span>
              </li>
              <li>
                <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                  Built with Next.js 14
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200 dark:border-red-900/30">
          <p className="text-center text-xs sm:text-sm text-gray-500 dark:text-gray-500">
            © {new Date().getFullYear()} MovieDB. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

