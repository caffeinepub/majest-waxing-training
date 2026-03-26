import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { identity, login, clear } = useInternetIdentity();

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Courses", to: "/" },
    { label: "Certification", to: "/" },
    { label: "About", to: "/" },
  ];

  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{
        backgroundColor: "oklch(var(--header-bg))",
        borderColor: "oklch(var(--border))",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 no-underline"
            data-ocid="nav.link"
          >
            <img
              src="/assets/uploads/img_5924-019d2aad-7b37-763d-8010-075a87442063-1.png"
              alt="Majesty Waxing"
              className="h-12 w-12 rounded-full object-cover shadow-sm"
            />
            <span
              className="font-serif text-xl font-bold tracking-wide hidden sm:block"
              style={{ color: "oklch(var(--foreground))" }}
            >
              Majesty Waxing
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-sm font-medium transition-colors"
                style={{ color: "oklch(var(--muted-foreground))" }}
                data-ocid="nav.link"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/dashboard"
              className="text-sm font-semibold transition-colors"
              style={{ color: "oklch(var(--gold))" }}
              data-ocid="nav.link"
            >
              Admin Portal
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {identity ? (
              <Button
                variant="outline"
                size="sm"
                className="font-semibold"
                style={{
                  borderColor: "oklch(var(--gold))",
                  color: "oklch(var(--gold))",
                  backgroundColor: "transparent",
                }}
                onClick={() => clear()}
                data-ocid="nav.secondary_button"
              >
                Log out
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="font-semibold"
                style={{
                  borderColor: "oklch(var(--gold))",
                  color: "oklch(var(--gold))",
                  backgroundColor: "transparent",
                }}
                onClick={() => login()}
                data-ocid="nav.secondary_button"
              >
                Log in
              </Button>
            )}
            <Button
              size="sm"
              className="font-semibold text-white"
              style={{ backgroundColor: "oklch(var(--gold))" }}
              onClick={() => navigate({ to: "/" })}
              data-ocid="nav.primary_button"
            >
              Enrol Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden p-2"
            style={{ color: "oklch(var(--foreground))" }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-4 pb-4 pt-2 flex flex-col gap-3 border-t"
          style={{
            backgroundColor: "oklch(var(--header-bg))",
            borderColor: "oklch(var(--border))",
          }}
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm font-medium py-1 transition-colors"
              style={{ color: "oklch(var(--muted-foreground))" }}
              onClick={() => setMenuOpen(false)}
              data-ocid="nav.link"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/dashboard"
            className="text-sm font-semibold py-1"
            style={{ color: "oklch(var(--gold))" }}
            onClick={() => setMenuOpen(false)}
            data-ocid="nav.link"
          >
            Admin Portal
          </Link>
          <div className="flex gap-3 mt-2">
            {identity ? (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 font-semibold"
                style={{
                  borderColor: "oklch(var(--gold))",
                  color: "oklch(var(--gold))",
                  backgroundColor: "transparent",
                }}
                onClick={() => {
                  clear();
                  setMenuOpen(false);
                }}
              >
                Log out
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 font-semibold"
                style={{
                  borderColor: "oklch(var(--gold))",
                  color: "oklch(var(--gold))",
                  backgroundColor: "transparent",
                }}
                onClick={() => {
                  login();
                  setMenuOpen(false);
                }}
              >
                Log in
              </Button>
            )}
            <Button
              size="sm"
              className="flex-1 font-semibold text-white"
              style={{ backgroundColor: "oklch(var(--gold))" }}
              onClick={() => navigate({ to: "/" })}
            >
              Enrol Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
