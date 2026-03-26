import { Button } from "@/components/ui/button";
import { modules } from "@/data/modules";
import { useCompletedModules } from "@/hooks/useQueries";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, Copy, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export function HomePage() {
  const navigate = useNavigate();
  const { data: completedModules = [] } = useCompletedModules();
  const completedSet = new Set(completedModules.map((n) => Number(n)));
  const completedCount = completedSet.size;
  const allDone = completedCount === modules.length;

  const handleCopyEtransfer = () => {
    navigator.clipboard
      .writeText("reesha17@outlook.com")
      .then(() => {
        toast.success(
          "E-transfer address copied! Send your payment to reesha17@outlook.com",
        );
      })
      .catch(() => {
        toast.error(
          "Could not copy. Please manually send to reesha17@outlook.com",
        );
      });
  };

  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative min-h-[520px] flex items-center overflow-hidden"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-waxing-studio.dim_1920x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,235,240,0.88) 0%, rgba(255,215,225,0.65) 55%, rgba(255,235,240,0.35) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-xl"
          >
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-3"
              style={{ color: "oklch(var(--gold))" }}
            >
              Professional Waxing Academy
            </p>
            <h1
              className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-5"
              style={{ color: "oklch(var(--foreground))" }}
            >
              Master the Art of
              <br />
              <span style={{ color: "oklch(var(--gold))" }}>
                Professional Waxing
              </span>
            </h1>
            <p
              className="text-lg mb-8 leading-relaxed"
              style={{ color: "oklch(0.35 0.05 10)" }}
            >
              Comprehensive training across 10 modules — from sanitation to
              business management. Build the skills and confidence to deliver
              exceptional results.
            </p>
            <Button
              size="lg"
              className="text-white font-semibold text-base px-8 py-3 shadow-md"
              style={{ backgroundColor: "oklch(var(--gold))" }}
              onClick={() => {
                const el = document.getElementById("modules-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="hero.primary_button"
            >
              View All Courses
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Progress Banner */}
      {completedCount > 0 && (
        <div
          className="py-4 px-4 text-center text-sm font-medium"
          style={{
            backgroundColor: "oklch(var(--gold) / 0.15)",
            color: "oklch(var(--foreground))",
          }}
        >
          🎓 You have completed{" "}
          <strong>
            {completedCount} of {modules.length}
          </strong>{" "}
          modules
        </div>
      )}

      {/* Tuition & Enrollment Section */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: "oklch(1.0 0.005 350)" }}
        id="tuition-section"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-2"
              style={{ color: "oklch(var(--gold))" }}
            >
              Investment
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "oklch(var(--foreground))" }}
            >
              Tuition &amp; Enrollment
            </h2>
            <p
              className="text-sm"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              Choose the program that fits your learning goals
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl p-7 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, oklch(0.99 0.01 350), oklch(0.97 0.025 355))",
                border: "2px solid oklch(var(--gold) / 0.35)",
                boxShadow: "0 4px 24px 0 oklch(0.75 0.08 355 / 0.15)",
              }}
              data-ocid="tuition.card"
            >
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                style={{
                  backgroundColor: "oklch(var(--gold) / 0.15)",
                  color: "oklch(var(--gold))",
                }}
              >
                Core Program
              </span>
              <h3
                className="font-serif text-xl font-bold mb-1"
                style={{ color: "oklch(0.20 0.03 10)" }}
              >
                Module Training (Online)
              </h3>
              <p
                className="text-4xl font-bold font-serif mt-3 mb-4"
                style={{ color: "oklch(var(--gold))" }}
              >
                $250
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.45 0.05 10)" }}
              >
                Full access to all 10 online training modules, quizzes, and a
                Certificate of Completion upon passing.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl p-7 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, oklch(0.99 0.01 350), oklch(0.97 0.025 355))",
                border: "1px solid oklch(0.90 0.04 355)",
                boxShadow: "0 4px 24px 0 oklch(0.75 0.08 355 / 0.10)",
              }}
              data-ocid="tuition.card"
            >
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                style={{
                  backgroundColor: "oklch(0.92 0.04 355)",
                  color: "oklch(0.48 0.10 355)",
                }}
              >
                Optional Add-On
              </span>
              <h3
                className="font-serif text-xl font-bold mb-1"
                style={{ color: "oklch(0.20 0.03 10)" }}
              >
                Starter Kit &amp; Practical Training
              </h3>
              <p
                className="text-4xl font-bold font-serif mt-3 mb-1"
                style={{ color: "oklch(0.58 0.12 340)" }}
              >
                +$250
              </p>
              <p
                className="text-xs mb-3"
                style={{ color: "oklch(var(--muted-foreground))" }}
              >
                Additional — optional
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.45 0.05 10)" }}
              >
                Includes your professional starter kit plus a hands-on practical
                session. Available via video call or in-person.
              </p>
              <img
                src="/assets/uploads/72328ba9-4dd6-4cd5-b4d4-445f8dbf003e-019d2aad-7adf-7498-920e-8852d88d4eb6-2.jpeg"
                alt="Waxing Starter Kit Contents"
                className="w-full rounded-lg mt-4 object-contain"
                style={{ maxHeight: "320px" }}
              />
            </motion.div>
          </div>

          {/* Total */}
          <div
            className="text-center py-4 rounded-xl mb-8 text-sm font-semibold"
            style={{
              backgroundColor: "oklch(var(--gold) / 0.08)",
              color: "oklch(0.35 0.06 10)",
              border: "1px solid oklch(var(--gold) / 0.20)",
            }}
          >
            Full program (online + practical):{" "}
            <span style={{ color: "oklch(var(--gold))" }}>$500 total</span>
          </div>

          {/* Pay button */}
          <div className="text-center space-y-3">
            <Button
              size="lg"
              onClick={handleCopyEtransfer}
              className="text-white font-semibold text-base px-10 py-3 shadow-md gap-2"
              style={{ backgroundColor: "oklch(var(--gold))" }}
              data-ocid="tuition.primary_button"
            >
              <Copy size={16} />
              Pay via E-Transfer
            </Button>
            <p
              className="text-xs"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              Questions?{" "}
              <a
                href="mailto:kareeshac177@gmail.com"
                className="underline hover:opacity-75"
                style={{ color: "oklch(var(--gold))" }}
              >
                kareeshac177@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section
        id="modules-section"
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: "oklch(var(--dark-section))" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-2"
              style={{ color: "oklch(var(--gold))" }}
            >
              Curriculum
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "oklch(var(--foreground))" }}
            >
              Explore Our Modules
            </h2>
            <p
              className="max-w-xl mx-auto"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              {completedCount > 0
                ? `${completedCount} of ${modules.length} modules completed`
                : `${modules.length} comprehensive modules covering every aspect of professional waxing`}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {modules.map((mod, idx) => {
              const isComplete = completedSet.has(mod.id);
              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="group relative rounded-xl overflow-hidden flex flex-col cursor-pointer hover:scale-[1.02] transition-transform duration-200"
                  style={{
                    backgroundColor: "oklch(0.99 0.01 350)",
                    boxShadow: "0 2px 20px 0 oklch(0.75 0.08 355 / 0.18)",
                    border: "1px solid oklch(0.92 0.04 355)",
                  }}
                  onClick={() => navigate({ to: `/module/${mod.id}` })}
                  data-ocid={`modules.item.${idx + 1}`}
                >
                  <div
                    className="h-1 w-full"
                    style={{
                      background: isComplete
                        ? "oklch(0.65 0.14 145)"
                        : "linear-gradient(90deg, oklch(var(--gold)), oklch(var(--mauve)))",
                    }}
                  />
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="text-xs font-bold uppercase tracking-widest px-2 py-1 rounded-full"
                        style={{
                          backgroundColor: "oklch(var(--gold) / 0.12)",
                          color: "oklch(var(--gold))",
                        }}
                      >
                        Module {mod.id}
                      </span>
                      {isComplete && (
                        <CheckCircle2
                          size={18}
                          className="text-green-600"
                          aria-label="Completed"
                        />
                      )}
                    </div>

                    <h3
                      className="font-serif font-bold text-base leading-snug mb-2"
                      style={{ color: "oklch(var(--foreground))" }}
                    >
                      {mod.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed flex-1 mb-4"
                      style={{ color: "oklch(var(--muted-foreground))" }}
                    >
                      {mod.shortDescription}
                    </p>

                    <button
                      type="button"
                      className="flex items-center gap-1.5 text-sm font-semibold mt-auto transition-colors"
                      style={{ color: "oklch(var(--gold))" }}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate({ to: `/module/${mod.id}` });
                      }}
                      data-ocid={`modules.secondary_button.${idx + 1}`}
                    >
                      <BookOpen size={14} />
                      Learn More
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Congratulations Banner - shown when all modules complete */}
      {allDone && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-14 px-4 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.10 355), oklch(0.65 0.13 340))",
          }}
          data-ocid="certificate.panel"
        >
          <GraduationCap size={48} className="mx-auto mb-4 text-white" />
          <h2 className="font-serif text-3xl font-bold text-white mb-2">
            Congratulations! You&apos;ve Completed the Program
          </h2>
          <p className="text-white/80 text-base mb-6">
            You are now ready to receive your Certificate of Completion.
          </p>
          <button
            type="button"
            onClick={() =>
              navigate({ to: "/certificate", search: { name: "Graduate" } })
            }
            className="px-8 py-3 rounded-lg font-semibold text-sm shadow-md"
            style={{ backgroundColor: "white", color: "oklch(var(--gold))" }}
            data-ocid="certificate.primary_button"
          >
            Get Your Certificate
          </button>
        </motion.section>
      )}
    </main>
  );
}
