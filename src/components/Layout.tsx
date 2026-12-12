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
    { label: "Client Portal", href: "/client-portal" },
  ];

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground selection:bg-[#244BE8] selection:text-white">
      <div className="kit-ground" aria-hidden="true" />
      <div className="kit-pattern" aria-hidden="true" />

      {/* Top Navbar */}
      <header data-webild-section="Header" className="fixed top-0 left-0 right-0 z-50 bg-[#111318]/90 backdrop-blur-md border-b border-border/40">
        <div className="w-[var(--container)] mx-auto h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#244BE8] text-white flex items-center justify-center font-heading font-extrabold text-lg shadow-lg shadow-[#244BE8]/30 group-hover:scale-105 transition-transform">
              C
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-base sm:text-lg tracking-wider text-foreground uppercase">
                BUILT BY CHOICE
              </span>
              <span className="text-[10px] font-mono text-[#244BE8] tracking-widest uppercase font-semibold">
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
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#244BE8] font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/apply"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#244BE8] text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-[#1f40cd] transition-all shadow-md shadow-[#244BE8]/30"
            >
              <span>Apply</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-lg bg-card border border-border text-foreground hover:text-[#244BE8]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#111318] border-b border-border px-6 py-6 space-y-4">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-foreground hover:text-[#244BE8] py-2 border-b border-border/20"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="pt-2">
              <Link
                to="/apply"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#244BE8] text-white text-sm font-mono font-bold uppercase tracking-wider"
              >
                <span>Apply for Coaching</span>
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
      <footer data-webild-section="Footer" data-section="footer" className="bg-[#0b0c10] border-t border-border/40 py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#244BE8] text-white flex items-center justify-center font-heading font-extrabold text-base">
                  C
                </div>
                <span className="font-heading font-extrabold text-lg tracking-wider text-foreground uppercase">
                  BUILT BY CHOICE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
                Private 1:1 personal training by application. Live virtual coaching, traveling in-person training, and dedicated travel bookings. Faceless, direct, and zero performative fluff.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#244BE8]">
                <ShieldCheck className="w-4 h-4" />
                <span>Strict Discretion Protocol</span>
              </div>
            </div>

            {/* Navigation links column */}
            <div className="md:col-span-4 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#244BE8] font-bold">
                NAVIGATION
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <Link to="/" className="hover:text-foreground transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/training" className="hover:text-foreground transition-colors">
                    Training Packages ($560 / $125 / $750)
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-foreground transition-colors">
                    How It Works (Assess, Program, Coach, Adjust)
                  </Link>
                </li>
                <li>
                  <Link to="/cities-and-travel" className="hover:text-foreground transition-colors">
                    Cities & Travel Bookings
                  </Link>
                </li>
                <li>
                  <Link to="/apply" className="hover:text-foreground transition-colors">
                    Apply for Coaching
                  </Link>
                </li>
                <li>
                  <Link to="/client-portal" className="hover:text-foreground transition-colors">
                    Private Client Portal & AI Workflows
                  </Link>
                </li>
              </ul>
            </div>

            {/* Terms & Legal column */}
            <div className="md:col-span-3 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#244BE8] font-bold">
                LEGAL & CONTACT
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <Link to="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-foreground transition-colors">
                    Training Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
            <span>© {new Date().getFullYear()} BUILT BY CHOICE. All rights reserved.</span>
            <span>Private Coaching, By Application.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
