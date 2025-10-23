import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Furnish</h3>
            <p className="text-sm opacity-90">Premium furniture for modern living.</p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4 font-semibold">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="transition-opacity hover:opacity-80">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition-opacity hover:opacity-80">
                  Dining
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition-opacity hover:opacity-80">
                  Seating
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition-opacity hover:opacity-80">
                  Storage
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 font-semibold">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-80">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/" className="transition-opacity hover:opacity-80">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/" className="transition-opacity hover:opacity-80">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/" className="transition-opacity hover:opacity-80">
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>hello@furnish.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4" />
                <span>123 Design St, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-primary-foreground/20 flex flex-col items-center justify-between border-t pt-8 text-sm opacity-90 md:flex-row">
          <p>&copy; 2025 Furnish. All rights reserved.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <Link href="/" className="transition-opacity hover:opacity-80">
              Privacy Policy
            </Link>
            <Link href="/" className="transition-opacity hover:opacity-80">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
