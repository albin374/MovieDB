import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "MovieDB - Top 250 Movies Directory",
  description:
    "Discover and explore the top 250 movies of all time. Browse by genre, year, rating, and more.",
  keywords: ["movies", "film directory", "top movies", "movie ratings"],
  authors: [{ name: "MovieDB" }],
  openGraph: {
    title: "MovieDB - Top 250 Movies Directory",
    description: "Discover and explore the top 250 movies of all time",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white dark:bg-black text-gray-900 dark:text-white antialiased transition-colors duration-300">
        <ThemeProvider>
          <Navigation />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

