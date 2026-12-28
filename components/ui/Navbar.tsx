'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return pathname === path ? "text-primary font-medium" : "text-navbar-500";
  };

  return (
    <nav className="relative w-full backdrop-blur-sm bg-navbar-500/35">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/Logo/Vaultmark.png"
            width={32}
            height={32}
            alt="logo"
            className="h-8 w-8 shrink-0"
          />
          <h1 className="text-[18px] font-semibold font-[Geist] whitespace-nowrap">
            DevSnippets Vault
          </h1>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          <li>
            <Link href="/" className={isActive("/")}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/items" className={isActive("/items")}>
              All Snippets
            </Link>
          </li>
          <li>
            <Link href="/about" className={isActive("/about")}>
              About
            </Link>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-navbar-500 hover:bg-muted focus:outline-none"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-3 border-t border-border/40 px-4 py-4 sm:px-6">
          <li>
            <Link
              href="/"
              className={isActive("/")}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/items"
              className={isActive("/items")}
              onClick={() => setMenuOpen(false)}
            >
              All Snippets
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={isActive("/about")}
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
