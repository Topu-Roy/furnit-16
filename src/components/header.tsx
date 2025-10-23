"use client";

import { useState } from "react";
import { Menu, Search, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "./auth-context";
import { ProfileDropdown } from "./profile-dropdown";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn } = useAuth();

  return (
    <header className="bg-background border-border sticky top-0 z-50 border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary flex h-8 w-8 items-center justify-center rounded-lg">
              <span className="text-primary-foreground text-lg font-bold">F</span>
            </div>
            <span className="hidden text-lg font-semibold sm:inline">Furnish</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/shop" className="hover:text-primary text-sm font-medium transition-colors">
              Shop
            </Link>
            <Link href="/" className="hover:text-primary text-sm font-medium transition-colors">
              About
            </Link>
            <Link href="/" className="hover:text-primary text-sm font-medium transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="bg-accent text-accent-foreground absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full text-xs">
                  0
                </span>
              </Button>
            </Link>

            {isLoggedIn ? (
              <ProfileDropdown />
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="hidden sm:inline-flex">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="flex flex-col gap-2 pb-4 md:hidden">
            <Link href="/shop" className="hover:text-primary py-2 text-sm font-medium transition-colors">
              Shop
            </Link>
            <Link href="/" className="hover:text-primary py-2 text-sm font-medium transition-colors">
              About
            </Link>
            <Link href="/" className="hover:text-primary py-2 text-sm font-medium transition-colors">
              Contact
            </Link>
            {!isLoggedIn && (
              <div className="border-border flex flex-col gap-2 border-t pt-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="w-full justify-start">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
