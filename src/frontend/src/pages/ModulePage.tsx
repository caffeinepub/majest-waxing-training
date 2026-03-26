import { Quiz } from "@/components/Quiz";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { modules } from "@/data/modules";
import {
  useIsModuleComplete,
  useMarkModuleComplete,
  useModuleNotes,
  useSaveModuleNotes,
} from "@/hooks/useQueries";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function ModulePage() {
  const params = useParams({ from: "/module/$moduleId" });
  const navigate = useNavigate();
  const moduleId = Number(params.moduleId);
  const mod = modules.find((m) => m.id === moduleId);

  const { data: savedNotes, isLoading: notesLoading } =
    useModuleNotes(moduleId);
  const { data: isComplete } = useIsModuleComplete(moduleId);
  const saveNotes = useSaveModuleNotes();
  const markComplete = useMarkModuleComplete();

  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (savedNotes !== undefined) {
      setNotes(savedNotes);
    }
  }, [savedNotes]);

  if (!mod) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Module not found.</p>
      </div>
    );
  }

  const prevModule = moduleId > 1 ? moduleId - 1 : null;
  const nextModule = moduleId < modules.length ? moduleId + 1 : null;

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "oklch(var(--background))" }}
    >
      {/* Module Header */}
      <div
        className="py-10 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.72 0.10 355), oklch(0.65 0.13 340))",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-2 text-white/80 hover:text-white text-sm mb-5 transition-colors"
            data-ocid="module.secondary_button"
          >
            <ArrowLeft size={16} />
            Back to All Modules
          </button>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-1"
                style={{ color: "oklch(0.95 0.05 55)" }}
              >
                Module {mod.id} of {modules.length}
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                {mod.title}
              </h1>
            </div>
            {isComplete && (
              <div className="flex items-center gap-2 bg-green-600/20 text-green-200 text-sm font-semibold px-3 py-2 rounded-full">
                <CheckCircle2 size={16} />
                Completed
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Module Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="space-y-10">
          {mod.topics.map((topic, topicIdx) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: topicIdx * 0.08 }}
              className="rounded-xl p-6 sm:p-8"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.98 0.02 355), oklch(0.96 0.025 10))",
                boxShadow: "0 2px 12px 0 rgba(111,74,82,0.08)",
                borderLeft: "4px solid oklch(var(--gold))",
              }}
            >
              {/* Topic heading */}
              <div className="flex items-start gap-3 mb-5">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style={{
                    backgroundColor: "oklch(0.78 0.09 355)",
                    color: "oklch(0.15 0.02 10)",
                  }}
                >
                  {topicIdx + 1}
                </div>
                <h2
                  className="font-serif text-xl sm:text-2xl font-bold leading-snug"
                  style={{
                    color: "oklch(var(--dark-section))",
                    letterSpacing: "0.01em",
                  }}
                >
                  {topic.title}
                </h2>
              </div>

              {/* Topic paragraphs */}
              <div className="space-y-4 pl-11">
                {topic.content.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-base leading-relaxed"
                    style={{ color: "oklch(0.32 0.03 10)" }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Student Notes Section */}
        <div
          className="mt-12 rounded-xl p-6 sm:p-8"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.98 0.02 355), oklch(0.96 0.025 10))",
            boxShadow: "0 2px 12px 0 rgba(111,74,82,0.08)",
            borderLeft: "4px solid oklch(var(--gold))",
          }}
          data-ocid="module.panel"
        >
          <h2
            className="font-serif text-xl font-bold mb-2"
            style={{
              color: "oklch(var(--dark-section))",
              letterSpacing: "0.01em",
            }}
          >
            Student Notes
          </h2>
          <p className="text-sm mb-4" style={{ color: "oklch(0.50 0.04 10)" }}>
            Use this space for your personal notes on this module. Notes are
            saved automatically when you click outside the field.
          </p>
          {notesLoading ? (
            <Skeleton className="h-32 w-full" />
          ) : (
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={async () => {
                try {
                  await saveNotes.mutateAsync({ moduleId, notes });
                  toast.success("Notes saved");
                } catch {
                  toast.error("Failed to save notes");
                }
              }}
              placeholder="Write your notes here..."
              className="min-h-32 resize-y text-sm"
              data-ocid="module.textarea"
            />
          )}
          {saveNotes.isPending && (
            <p
              className="text-xs mt-2 flex items-center gap-1"
              style={{ color: "oklch(var(--gold))" }}
              data-ocid="module.loading_state"
            >
              <Loader2 size={12} className="animate-spin" />
              Saving...
            </p>
          )}
        </div>

        {/* Quiz Section */}
        <Quiz moduleId={moduleId} moduleName={mod.title} />

        {/* Mark Complete + Navigation */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-3">
            {prevModule && (
              <Button
                variant="outline"
                onClick={() => navigate({ to: `/module/${prevModule}` })}
                data-ocid="module.secondary_button"
              >
                <ArrowLeft size={14} className="mr-1" />
                Module {prevModule}
              </Button>
            )}
            {nextModule && (
              <Button
                variant="outline"
                onClick={() => navigate({ to: `/module/${nextModule}` })}
                data-ocid="module.secondary_button"
              >
                Module {nextModule}
                <ArrowLeft size={14} className="ml-1 rotate-180" />
              </Button>
            )}
          </div>

          {!isComplete ? (
            <Button
              size="lg"
              className="text-white font-semibold min-w-48"
              style={{ backgroundColor: "oklch(var(--gold))" }}
              disabled={markComplete.isPending}
              onClick={async () => {
                try {
                  await markComplete.mutateAsync(moduleId);
                  toast.success("Module marked as complete! 🎉");
                } catch {
                  toast.error("Failed to mark complete");
                }
              }}
              data-ocid="module.primary_button"
            >
              {markComplete.isPending ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                "Mark as Complete"
              )}
            </Button>
          ) : (
            <div
              className="flex items-center gap-2 text-green-700 font-semibold text-sm px-4 py-2 rounded-lg bg-green-50 border border-green-200"
              data-ocid="module.success_state"
            >
              <CheckCircle2 size={18} />
              Module Complete
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
