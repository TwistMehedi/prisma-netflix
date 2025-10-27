"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-black/90 text-white backdrop-blur-md sticky top-0 z-50 border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">
              F
            </div>
            <span className="hidden sm:inline-block font-semibold text-lg">
              F a l s e
            </span>
          </Link>

          {/* Center: Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-sm font-medium text-white/80 hover:text-indigo-400 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-white/80 hover:text-indigo-400 transition-colors"
            >
              About
            </Link>
            <Link
              href="/services"
              className="text-sm font-medium text-white/80 hover:text-indigo-400 transition-colors"
            >
              Services
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium text-white/80 hover:text-indigo-400 transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-white/80 hover:text-indigo-400 transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Right: Search + Auth + Menu */}
          <div className="flex items-center gap-3">
            {/* Search (Hidden on mobile) */}
            <div className="hidden sm:flex items-center">
              <input
                aria-label="Search"
                placeholder="Search..."
                className="px-3 py-1.5 rounded-md border border-gray-700 bg-transparent text-sm w-40 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
              />
            </div>

            {/* Auth Buttons (Desktop) */}
            <div className="hidden sm:flex items-center gap-2">
              <SignedOut>
                <SignInButton>
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton>
                  <Button
                    size="sm"
                    className="bg-indigo-600 hover:bg-indigo-500"
                  >
                    Sign Up
                  </Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen((s) => !s)}
              aria-label="Toggle menu"
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-gray-800 transition"
            >
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-2 pb-4 border-t border-gray-800 animate-fadeIn">
            <div className="flex flex-col space-y-3 px-3 pt-3">
              <Link
                href="/"
                className="text-sm font-medium text-white/90 hover:text-indigo-400 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-white/90 hover:text-indigo-400 transition-colors"
              >
                About
              </Link>
              <Link
                href="/services"
                className="text-sm font-medium text-white/90 hover:text-indigo-400 transition-colors"
              >
                Services
              </Link>
              <Link
                href="/blog"
                className="text-sm font-medium text-white/90 hover:text-indigo-400 transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-white/90 hover:text-indigo-400 transition-colors"
              >
                Contact
              </Link>

              {/* Mobile Search */}
              <div className="pt-3">
                <input
                  aria-label="Mobile search"
                  placeholder="Search..."
                  className="w-full px-3 py-2 rounded-md border border-gray-700 bg-transparent text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
                />
              </div>

              {/* Auth Buttons (Mobile) */}
              <div className="flex flex-col gap-2 pt-3">
                <SignedOut>
                  <SignInButton>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-gray-700"
                    >
                      Sign In
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button
                      size="sm"
                      className="w-full bg-indigo-600 hover:bg-indigo-500"
                    >
                      Sign Up
                    </Button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <div className="flex justify-start pl-1">
                    <UserButton afterSignOutUrl="/" />
                  </div>
                </SignedIn>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
