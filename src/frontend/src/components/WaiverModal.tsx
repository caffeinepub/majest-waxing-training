import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useActor } from "@/hooks/useActor";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface WaiverModalProps {
  onSigned: () => void;
}

export function WaiverModal({ onSigned }: WaiverModalProps) {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [fullName, setFullName] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { data: hasSigned, isLoading } = useQuery<boolean>({
    queryKey: ["hasSignedWaiver"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.hasSignedWaiver();
    },
    enabled: !!actor && !isFetching,
  });

  const handleSign = async () => {
    if (!actor || !fullName.trim() || !agreed) return;
    setSubmitting(true);
    setError("");
    try {
      await actor.signWaiver(fullName.trim());
      await queryClient.invalidateQueries({ queryKey: ["hasSignedWaiver"] });
      onSigned();
    } catch (_e) {
      setError(
        "There was an error submitting your agreement. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading || hasSigned) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{
          backgroundColor: "rgba(60,20,30,0.55)",
          backdropFilter: "blur(4px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        data-ocid="waiver.modal"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
          style={{
            background:
              "linear-gradient(145deg, oklch(0.99 0.01 350), oklch(0.97 0.025 10))",
            border: "1px solid oklch(0.90 0.05 355)",
          }}
        >
          {/* Header */}
          <div
            className="px-8 py-6 flex items-center gap-4"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.72 0.10 355), oklch(0.65 0.13 340))",
            }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
            >
              <FileText size={24} className="text-white" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-white">
                Enrollment Agreement &amp; Liability Waiver
              </h2>
              <p className="text-white/70 text-sm mt-0.5">
                Please read and sign before accessing the course
              </p>
            </div>
          </div>

          {/* Contract Text */}
          <ScrollArea className="h-72 px-8 py-5">
            <div
              className="space-y-5 text-sm leading-relaxed"
              style={{ color: "oklch(0.30 0.03 10)" }}
            >
              <p
                className="font-semibold uppercase tracking-wide text-xs"
                style={{ color: "oklch(var(--gold))" }}
              >
                ENROLLMENT AGREEMENT AND LIMITATION OF LIABILITY
              </p>
              <p>
                By enrolling in and completing the Majesty Waxing Professional
                Training Program (&ldquo;Program&rdquo;), the undersigned
                (&ldquo;Student&rdquo;) acknowledges and agrees to the following
                terms and conditions:
              </p>

              <div>
                <p
                  className="font-bold mb-1"
                  style={{ color: "oklch(0.20 0.03 10)" }}
                >
                  1. Independent Professional Responsibility
                </p>
                <p>
                  Upon successful completion of this Program and receipt of a
                  Certificate of Completion, the Student assumes full and sole
                  responsibility for the application of all techniques, methods,
                  and procedures taught herein. The Student acknowledges that
                  the quality and safety of services rendered in their
                  professional practice are entirely within their own control
                  and subject to their professional judgment.
                </p>
              </div>

              <div>
                <p
                  className="font-bold mb-1"
                  style={{ color: "oklch(0.20 0.03 10)" }}
                >
                  2. Limitation of Liability
                </p>
                <p>
                  Majesty Waxing, its instructors, affiliates, employees, and
                  the training platform (collectively, &ldquo;the Program
                  Providers&rdquo;) shall not be held liable for any claims,
                  damages, losses, injuries, or adverse outcomes arising from
                  the Student&rsquo;s independent application of waxing
                  techniques following the completion of this Program. This
                  includes, but is not limited to, claims arising from improper
                  technique, client reactions, or failure to adhere to safety
                  protocols in the Student&rsquo;s business operations.
                </p>
              </div>

              <div>
                <p
                  className="font-bold mb-1"
                  style={{ color: "oklch(0.20 0.03 10)" }}
                >
                  3. No Warranty of Outcome
                </p>
                <p>
                  Completion of this Program and issuance of a Certificate of
                  Completion certifies that the Student has successfully
                  demonstrated competency within a structured training
                  environment. It does not guarantee specific business outcomes,
                  client satisfaction, or the absence of risk in professional
                  practice.
                </p>
              </div>

              <div>
                <p
                  className="font-bold mb-1"
                  style={{ color: "oklch(0.20 0.03 10)" }}
                >
                  4. Acknowledgment of Understanding
                </p>
                <p>
                  The Student confirms they have read, understood, and
                  voluntarily agree to these terms as a condition of enrollment.
                </p>
              </div>
            </div>
          </ScrollArea>

          {/* Signature Form */}
          <div
            className="px-8 pb-8 pt-4 space-y-4"
            style={{ borderTop: "1px solid oklch(0.92 0.04 355)" }}
          >
            <div className="space-y-1.5">
              <Label
                htmlFor="waiver-name"
                className="text-sm font-semibold"
                style={{ color: "oklch(0.30 0.03 10)" }}
              >
                Full Legal Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="waiver-name"
                placeholder="Enter your full legal name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="border-pink-200 focus:border-pink-400"
                data-ocid="waiver.input"
              />
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="waiver-agree"
                checked={agreed}
                onCheckedChange={(v) => setAgreed(v === true)}
                data-ocid="waiver.checkbox"
              />
              <Label
                htmlFor="waiver-agree"
                className="text-sm leading-snug cursor-pointer"
                style={{ color: "oklch(0.35 0.04 10)" }}
              >
                I have read and agree to the Enrollment Agreement and Limitation
                of Liability
              </Label>
            </div>

            {error && (
              <p
                className="text-xs text-red-600"
                data-ocid="waiver.error_state"
              >
                {error}
              </p>
            )}

            <Button
              onClick={handleSign}
              disabled={!fullName.trim() || !agreed || submitting}
              className="w-full text-white font-semibold py-3 text-sm"
              style={{ backgroundColor: "oklch(var(--gold))" }}
              data-ocid="waiver.submit_button"
            >
              <ShieldCheck size={16} className="mr-2" />
              {submitting ? "Submitting..." : "I Agree & Continue to Course"}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
