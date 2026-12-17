import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { Tv } from "lucide-react";
import NavLink from "./NavLink";
import RandomButton from "./RandomButton";
import AuthStatus from "./AuthStatus";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My TV Explorer",
  description: "Serien entdecken mit TVMaze",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="flex flex-wrap items-center gap-2 border-b border-zinc-200 px-6 py-3 text-lg font-semibold dark:border-zinc-800">
          <Tv className="size-5" aria-hidden />
          My TV Explorer
          <nav className="ml-auto flex flex-wrap items-center gap-3 text-sm font-normal">
            {/* usePathname() braucht bei dynamischen Routen ein Suspense */}
            <Suspense fallback={<span>Shows</span>}>
              <NavLink href="/shows">Shows</NavLink>
            </Suspense>
            <RandomButton />
            <AuthStatus />
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
