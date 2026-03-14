import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "AI Journal",
  description: "AI-assisted journal analysis and emotional insights",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-linear-to-b from-gray-50 to-gray-100 antialiased">
        <main className="min-h-screen">
          <header className="sticky top-0 z-50 bg-white shadow p-4">
            <div className="max-w-7xl mx-auto font-semibold text-lg">
              AI Journal
            </div>
          </header>

          <main className="max-w-7xl mx-auto px-6 py-6">{children}</main>
        </main>
      </body>
    </html>
  );
}
