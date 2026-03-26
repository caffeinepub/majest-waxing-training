import { useSearch } from "@tanstack/react-router";
import { Award, Printer } from "lucide-react";
import { useState } from "react";

export function CertificatePage() {
  const search = useSearch({ from: "/certificate" }) as { name?: string };
  const [customName, setCustomName] = useState("");
  const studentName =
    search.name && search.name !== "Graduate"
      ? decodeURIComponent(search.name)
      : customName || search.name || "";

  const today = new Date().toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main
      className="min-h-screen py-12 px-4 print:p-0 print:m-0"
      style={{ backgroundColor: "oklch(0.97 0.015 30)" }}
    >
      {/* Controls - hidden on print */}
      <div className="max-w-3xl mx-auto mb-8 flex items-center justify-between print:hidden">
        <div className="flex-1 max-w-xs">
          {!search.name && (
            <label className="block">
              <span
                className="block text-sm font-semibold mb-1"
                style={{ color: "oklch(0.35 0.05 10)" }}
              >
                Enter your name for the certificate
              </span>
              <input
                type="text"
                placeholder="Full Name"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
                style={{
                  borderColor: "oklch(0.88 0.05 355)",
                  color: "oklch(0.25 0.03 10)",
                }}
                data-ocid="certificate.input"
              />
            </label>
          )}
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-white font-semibold text-sm shadow-md ml-4"
          style={{ backgroundColor: "oklch(var(--gold))" }}
          data-ocid="certificate.primary_button"
        >
          <Printer size={16} />
          Print Certificate
        </button>
      </div>

      {/* Certificate Document */}
      <div
        className="max-w-3xl mx-auto relative print:max-w-none print:shadow-none"
        style={{
          background: "oklch(1.0 0.0 0)",
          borderRadius: "16px",
          boxShadow: "0 8px 48px 0 rgba(111,74,82,0.15)",
          padding: "60px 72px",
          border: "2px solid oklch(0.88 0.06 355)",
        }}
        data-ocid="certificate.panel"
      >
        {/* Decorative corner borders */}
        <div
          className="absolute inset-4 pointer-events-none"
          style={{
            border: "1px solid oklch(0.90 0.05 355)",
            borderRadius: "12px",
          }}
        />
        <div
          className="absolute inset-6 pointer-events-none"
          style={{
            border: "1px dashed oklch(0.92 0.04 355)",
            borderRadius: "10px",
          }}
        />

        <div className="relative z-10 text-center">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src="/assets/uploads/img_5924-019d2a58-4369-744f-b0ac-da2c61ca8e01-1.png"
              alt="Majesty Waxing"
              className="h-24 w-24 rounded-full object-cover shadow-lg"
              style={{ border: "3px solid oklch(var(--gold))" }}
            />
          </div>

          {/* Academy name */}
          <p
            className="text-sm font-bold uppercase tracking-[0.25em] mb-4"
            style={{ color: "oklch(var(--gold))" }}
          >
            Majesty Waxing Training Academy
          </p>

          {/* Award icon */}
          <div className="flex justify-center mb-4">
            <Award size={40} style={{ color: "oklch(var(--gold))" }} />
          </div>

          {/* Main title */}
          <h1
            className="font-serif text-4xl font-bold mb-2"
            style={{ color: "oklch(0.20 0.04 10)" }}
          >
            Certificate of Completion
          </h1>

          <div
            className="w-24 h-0.5 mx-auto my-5"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(var(--gold)), transparent)",
            }}
          />

          <p
            className="text-base mb-4"
            style={{ color: "oklch(0.45 0.05 10)" }}
          >
            This certifies that
          </p>

          {/* Student name */}
          <p
            className="font-serif text-3xl font-bold mb-5 italic"
            style={{ color: "oklch(0.65 0.13 340)" }}
          >
            {studentName || "___________________________"}
          </p>

          <p
            className="text-base leading-relaxed max-w-lg mx-auto mb-8"
            style={{ color: "oklch(0.35 0.04 10)" }}
          >
            has successfully completed the{" "}
            <strong>Majesty Waxing Professional Training Program</strong> and is
            hereby certified to perform professional waxing services in a
            business setting.
          </p>

          {/* Date + Signature */}
          <div className="flex justify-between items-end mt-12 gap-8">
            <div className="text-left">
              <div
                className="w-40 h-px mb-2"
                style={{ backgroundColor: "oklch(0.75 0.06 355)" }}
              />
              <p
                className="text-xs font-semibold"
                style={{ color: "oklch(0.50 0.05 10)" }}
              >
                Date of Completion
              </p>
              <p
                className="text-sm font-bold mt-0.5"
                style={{ color: "oklch(0.30 0.04 10)" }}
              >
                {today}
              </p>
            </div>
            <div className="text-right">
              <div
                className="w-48 h-px mb-2"
                style={{ backgroundColor: "oklch(0.75 0.06 355)" }}
              />
              <p
                className="text-xs font-semibold"
                style={{ color: "oklch(0.50 0.05 10)" }}
              >
                Authorized by
              </p>
              <p
                className="text-sm font-bold italic mt-0.5"
                style={{ color: "oklch(var(--gold))" }}
              >
                Majesty Waxing Training Academy
              </p>
            </div>
          </div>

          <div
            className="mt-10 pt-6"
            style={{ borderTop: "1px dashed oklch(0.90 0.04 355)" }}
          >
            <span
              className="inline-block text-xs font-semibold px-4 py-1.5 rounded-full"
              style={{
                backgroundColor: "oklch(var(--gold) / 0.12)",
                color: "oklch(var(--gold))",
                border: "1px solid oklch(var(--gold) / 0.30)",
              }}
            >
              🍁 Certified Professional Waxing Technician — Canada
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
