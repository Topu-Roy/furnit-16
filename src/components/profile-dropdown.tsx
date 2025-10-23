"use client";

import { useState } from "react";
import { LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { useAuth } from "./auth-context";

export function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary text-primary-foreground flex h-10 w-10 items-center justify-center rounded-full font-semibold transition-opacity hover:opacity-90"
        title={user.name}
      >
        {user.avatar}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="bg-background border-border absolute right-0 z-50 mt-2 w-48 rounded-lg border shadow-lg">
          {/* User Info */}
          <div className="border-border border-b px-4 py-3">
            <p className="text-foreground text-sm font-semibold">{user.name}</p>
            <p className="text-muted-foreground text-xs">{user.email}</p>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <Link href="/profile">
              <button
                onClick={() => setIsOpen(false)}
                className="text-foreground hover:bg-muted flex w-full items-center gap-2 px-4 py-2 text-sm transition-colors"
              >
                <User className="h-4 w-4" />
                My Profile
              </button>
            </Link>
            <Link href="/settings">
              <button
                onClick={() => setIsOpen(false)}
                className="text-foreground hover:bg-muted flex w-full items-center gap-2 px-4 py-2 text-sm transition-colors"
              >
                <Settings className="h-4 w-4" />
                Settings
              </button>
            </Link>
          </div>

          {/* Logout */}
          <div className="border-border border-t py-2">
            <button
              onClick={handleLogout}
              className="text-destructive hover:bg-muted flex w-full items-center gap-2 px-4 py-2 text-sm transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Close dropdown when clicking outside */}
      {isOpen && <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />}
    </div>
  );
}
