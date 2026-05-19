import type { Metadata } from "next";
import { bookConfig } from "@/config/book";
import "./globals.css";

export const metadata: Metadata = {
  title: bookConfig.title,
  description: bookConfig.seo.description,
  keywords: bookConfig.seo.keywords,
  openGraph: {
    title: bookConfig.title,
    description: bookConfig.seo.description,
    images: [bookConfig.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className="bg-white text-gray-900">
        <nav className="border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <a href="/" className="text-xl font-bold text-gray-900">
              {bookConfig.title}
            </a>
            <div className="flex gap-6">
              <a href="#about" className="text-sm text-gray-600 hover:text-gray-900">
                Over
              </a>
              <a href="#contact" className="text-sm text-gray-600 hover:text-gray-900">
                Contact
              </a>
            </div>
          </div>
        </nav>

        <main>{children}</main>

        <footer className="border-t border-gray-200 mt-16 py-8 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
            <p>© {new Date().getFullYear()} {bookConfig.author.name}</p>
            <p className="mt-2">Uitgegeven door {bookConfig.publisher.name}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
