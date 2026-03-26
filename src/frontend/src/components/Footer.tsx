export function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  const links = ["Home", "Courses", "Certification", "About"];

  return (
    <footer
      className="py-12"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.93 0.04 355) 0%, oklch(0.97 0.025 30) 100%)",
        borderTop: "1px solid oklch(0.90 0.04 355)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-1">
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/assets/uploads/img_5924-019d2aad-7b37-763d-8010-075a87442063-1.png"
                alt="Majesty Waxing"
                className="h-12 w-12 rounded-full object-cover shadow-sm"
              />
              <h2
                className="font-serif text-xl font-bold"
                style={{ color: "oklch(var(--foreground))" }}
              >
                Majesty Waxing
              </h2>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              Professional waxing training for estheticians across Canada.
              Elevate your skills with our comprehensive course modules.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-semibold text-xs uppercase tracking-widest mb-4"
              style={{ color: "oklch(var(--gold))" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {links.map((link) => (
                <li key={link}>
                  <span
                    className="transition-colors cursor-pointer hover:opacity-80"
                    style={{ color: "oklch(var(--muted-foreground))" }}
                  >
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="font-semibold text-xs uppercase tracking-widest mb-4"
              style={{ color: "oklch(var(--gold))" }}
            >
              Contact
            </h3>
            <a
              href="mailto:kareeshac177@gmail.com"
              className="text-sm hover:opacity-75 transition-opacity break-all"
              style={{ color: "oklch(var(--gold))" }}
            >
              kareeshac177@gmail.com
            </a>
          </div>

          {/* Accreditation */}
          <div>
            <h3
              className="font-semibold text-xs uppercase tracking-widest mb-4"
              style={{ color: "oklch(var(--gold))" }}
            >
              Accreditation
            </h3>
            <div className="flex flex-col gap-2">
              <span
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                style={{
                  backgroundColor: "oklch(var(--gold) / 0.12)",
                  color: "oklch(var(--gold))",
                  border: "1px solid oklch(var(--gold) / 0.25)",
                }}
              >
                Certified Training Provider
              </span>
              <span
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                style={{
                  backgroundColor: "oklch(var(--gold) / 0.12)",
                  color: "oklch(var(--gold))",
                  border: "1px solid oklch(var(--gold) / 0.25)",
                }}
              >
                Professional Esthetics Board
              </span>
              <span
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full mt-1"
                style={{
                  backgroundColor: "oklch(var(--gold) / 0.12)",
                  color: "oklch(var(--gold))",
                  border: "1px solid oklch(var(--gold) / 0.25)",
                }}
              >
                🍁 Canadian Academy
              </span>
            </div>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm"
          style={{
            borderColor: "oklch(0.90 0.04 355)",
            color: "oklch(var(--muted-foreground))",
          }}
        >
          <p>© {year} Majesty Waxing. All rights reserved.</p>
          <p>
            Built with <span style={{ color: "oklch(var(--gold))" }}>♥</span>{" "}
            using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "oklch(var(--gold))" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
