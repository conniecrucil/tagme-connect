import { Link, NavLink } from "react-router";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import tagmeLogo from "../assets/tagme-logo.svg";
import { getCartCount } from "~/lib/cartUtils";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `border-b-[3px] py-2 text-[17px] font-semibold text-spruce transition-colors hover:text-fern ${
    isActive ? "border-fern" : "border-transparent"
  }`;

export function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateCartCount = async () => {
      try {
        const totalItems = await getCartCount();
        setCartCount(totalItems);
      } catch (error) {
        console.error('Error updating cart count:', error);
      }
    };

    // Initial load
    updateCartCount();

    // Listen for custom cart update events
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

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
          {/* Cart Icon */}
          <Link to="/cart" aria-label="Cart" className="relative p-3 hover:bg-seaglass rounded-lg transition-colors">
            <svg className="h-7 w-7 text-spruce" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM20.25 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-fern text-foam text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                {cartCount}
              </span>
            )}
          </Link>
          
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
