import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { ShieldCheck, Menu, X, ArrowUpRight } from "lucide-react";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Training", href: "/training" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Cities & Travel", href: "/cities-and-travel" },
  ];

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-[#0D0C0B] text-[#F4EFE6] selection:bg-[#D6AA58] selection:text-[#0D0C0B]">
      <div className="kit-ground" aria-hidden="true" />

      {/* Compact Sticky Header */}
      <header data-webild-section="Header" className="sticky top-0 left-0 right-0 z-50 bg-[#0D0C0B]/95 backdrop-blur-md border-b border-[#F4EFE6]/10">
        <div className="w-[var(--container)] mx-auto h-16 sm:h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#D6AA58] text-[#0D0C0B] flex items-center justify-center font-heading font-extrabold text-base sm:text-lg shadow-md group-hover:scale-105 transition-transform">
              C
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-heading)] font-bold text-base sm:text-xl tracking-[0.18em] text-[#F4EFE6] uppercase">
                BUILT BY CHOICE
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-[#D6AA58] tracking-widest uppercase font-semibold">
                PRIVATE 1:1 COACHING
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-xs sm:text-sm font-mono tracking-wider uppercase transition-colors ${
                    isActive
                      ? "text-[#D6AA58] font-bold"
                      : "text-[#F4EFE6]/80 hover:text-[#D6AA58]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button: Compact Gold Pill Apply Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/apply"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#D6AA58] text-[#0D0C0B] text-xs font-mono font-extrabold tracking-widest uppercase hover:bg-[#e2b968] transition-all shadow-md hover:scale-[1.02]"
            >
              <span>APPLY</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              to="/apply"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#D6AA58] text-[#0D0C0B] text-[11px] font-mono font-extrabold tracking-wider uppercase hover:bg-[#e2b968]"
            >
              <span>APPLY</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg bg-[#161412] border border-[#F4EFE6]/15 text-[#F4EFE6] hover:text-[#D6AA58]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0D0C0B] border-b border-[#F4EFE6]/15 px-6 py-6 space-y-4">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-mono uppercase tracking-wider text-[#F4EFE6] hover:text-[#D6AA58] py-2 border-b border-[#F4EFE6]/10"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="pt-2">
              <Link
                to="/apply"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#D6AA58] text-[#0D0C0B] text-xs font-mono font-bold uppercase tracking-widest"
              >
                <span>APPLY FOR COACHING</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer data-webild-section="Footer" data-section="footer" className="bg-[#070706] border-t border-[#F4EFE6]/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#D6AA58] text-[#0D0C0B] flex items-center justify-center font-heading font-extrabold text-base">
                  C
                </div>
                <span className="font-[family-name:var(--font-heading)] font-bold text-xl tracking-[0.15em] text-[#F4EFE6] uppercase">
                  BUILT BY CHOICE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
                Private 1:1 personal training by application. Live virtual coaching, traveling in-person training, and dedicated travel bookings.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D6AA58]">
                <ShieldCheck className="w-4 h-4" />
                <span>Private 1:1 Coaching</span>
              </div>
            </div>

            {/* Navigation links column */}
            <div className="md:col-span-4 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D6AA58] font-bold">
                NAVIGATION
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <Link to="/" className="hover:text-[#F4EFE6] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/#reviews" className="hover:text-[#F4EFE6] transition-colors">
                    Client Reviews
                  </Link>
                </li>
                <li>
                  <Link to="/training" className="hover:text-[#F4EFE6] transition-colors">
                    Training Packages ($560 / $125 / $750)
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-[#F4EFE6] transition-colors">
                    How It Works (Assess, Program, Coach, Adjust)
                  </Link>
                </li>
                <li>
                  <Link to="/cities-and-travel" className="hover:text-[#F4EFE6] transition-colors">
                    Cities & Travel Bookings
                  </Link>
                </li>
                <li>
                  <Link to="/apply" className="hover:text-[#F4EFE6] transition-colors">
                    Apply for Coaching
                  </Link>
                </li>
              </ul>
            </div>

            {/* Terms & Legal column */}
            <div className="md:col-span-3 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D6AA58] font-bold">
                LEGAL & CONTACT
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <Link to="/contact" className="hover:text-[#F4EFE6] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-[#F4EFE6] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-[#F4EFE6] transition-colors">
                    Training Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#F4EFE6]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
            <span>© 2026 BUILT BY CHOICE LLC. All rights reserved.</span>
            <span>Private Coaching, By Application.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}