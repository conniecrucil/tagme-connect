import { Link, NavLink } from "react-router";
import { Button } from "./ui/button";
import { useState } from "react";
import tagmeLogo from "../assets/tagme-logo.svg";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `border-b-[3px] py-2 text-[17px] font-semibold text-spruce transition-colors hover:text-fern ${
    isActive ? "border-fern" : "border-transparent"
  }`;

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-haze font-body text-spruce">
      <div className="coast-wrap flex h-[88px] items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={tagmeLogo} alt="TagMe Connections" className="h-14 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-7">
          <NavLink to="/shop" className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center space-x-4">
          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-11 w-11 text-spruce hover:bg-seaglass md:hidden"
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t-2 border-shoreline bg-haze">
          <nav className="coast-wrap space-y-2 py-4">
            <Link 
              to="/shop" 
              className="block py-2.5 text-lg font-semibold text-spruce transition-colors hover:text-fern"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <Link 
              to="/about" 
              className="block py-2.5 text-lg font-semibold text-spruce transition-colors hover:text-fern"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="block py-2.5 text-lg font-semibold text-spruce transition-colors hover:text-fern"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
