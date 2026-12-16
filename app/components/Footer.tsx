import { MapPin, Mail } from "lucide-react";
import { Link } from "react-router";
import { TagMeLogoDark } from "./TagMeLogoDark";

export function Footer() {
  return (
    <footer className="relative bg-deep font-body text-[17px] leading-7 text-seaglass py-12">
      <div className="coast-wrap">
        {/* Main Footer Content - Four Column Layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo */}
          <div>
            <div className="flex items-center mb-4">
              <TagMeLogoDark width={80} height={96} className="mr-8" />
              <span className="-ml-2 font-display text-2xl font-bold text-foam">
                connections
              </span>
            </div>
          </div>

          {/* Company Info */}
          <div>
            <p>
              Revolutionizing professional networking with innovative e-business cards.
            </p>
          </div>

          {/* Contact & Location */}
          <div>
            <div className="flex items-start space-x-3 mb-4">
              <Mail className="h-5 w-5 shrink-0 text-sprout mt-1" />
              <div>
                <a 
                  href="mailto:contact@tagmeconnections.com" 
                  className="text-seaglass hover:text-foam transition-colors"
                >
                  contact@tagmeconnections.com
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 shrink-0 text-sprout mt-1" />
              <div>
                <p>Vancouver Island</p>
                <p>British Columbia, Canada</p>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <div className="space-y-2">
              <div>
                <Link to="/about" className="text-seaglass hover:text-foam transition-colors">
                  About
                </Link>
              </div>
              <div>
                <Link to="/privacy-policy" className="text-seaglass hover:text-foam transition-colors">
                  Privacy Policy
                </Link>
              </div>
              <div>
                <Link to="/terms-and-conditions" className="text-seaglass hover:text-foam transition-colors">
                  Terms and Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8">
          <p className="text-[15px]">
            © 2024 TagMe Connections. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
