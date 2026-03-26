import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { quizData } from "@/data/quizData";
import { useActor } from "@/hooks/useActor";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  CheckCircle2,
  Lock,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const PASSING_SCORE = 4;

interface QuizProps {
  moduleId: number;
  moduleName: string;
}

type QuizState = "idle" | "active" | "submitted";

export function Quiz({ moduleId, moduleName }: QuizProps) {
  const { identity, login } = useInternetIdentity();
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const quiz = quizData.find((q) => q.moduleId === moduleId);

  const { data: attemptsToday = BigInt(0), isLoading: attemptsLoading } =
    useQuery<bigint>({
      queryKey: ["attemptsToday", moduleId],
      queryFn: async () => {
        if (!actor) return BigInt(0);
        return actor.getAttemptsToday(BigInt(moduleId));
      },
      enabled: !!actor && !isFetching && !!identity,
    });

  const [quizState, setQuizState] = useState<QuizState>("idle");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    quiz ? Array(quiz.questions.length).fill(null) : [],
  );
  const [score, setScore] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [attemptsRemainingAfterSubmit, setAttemptsRemainingAfterSubmit] =
    useState<number | null>(null);

  if (!quiz) return null;

  const MAX_ATTEMPTS = 3;
  const attemptsUsed = Number(attemptsToday);
  const attemptsRemaining = MAX_ATTEMPTS - attemptsUsed;
  const isLocked = attemptsRemaining <= 0;

  function handleStartQuiz() {
    setCurrentQuestion(0);
    setSelectedAnswers(Array(quiz!.questions.length).fill(null));
    setScore(0);
    setAttemptsRemainingAfterSubmit(null);
    setQuizState("active");
  }

  function handleSelectAnswer(index: number) {
    setSelectedAnswers((prev) => {
      const next = [...prev];
      next[currentQuestion] = index;
      return next;
    });
  }

  function handleNext() {
    if (currentQuestion < quiz!.questions.length - 1) {
      setCurrentQuestion((c) => c + 1);
    }
  }

  async function handleSubmit() {
    if (!actor) return;
    const finalScore = quiz!.questions.reduce((acc, q, i) => {
      return acc + (selectedAnswers[i] === q.correctIndex ? 1 : 0);
    }, 0);
    setScore(finalScore);
    setSubmitting(true);
    try {
      const result = await actor.submitQuizAttempt(
        BigInt(moduleId),
        BigInt(finalScore),
        BigInt(quiz!.questions.length),
      );
      if (result.success) {
        queryClient.invalidateQueries({
          queryKey: ["attemptsToday", moduleId],
        });
        queryClient.invalidateQueries({ queryKey: ["myScores"] });
        // Record how many attempts remain after this submission
        setAttemptsRemainingAfterSubmit(attemptsRemaining - 1);
      } else {
        toast.error(
          result.message || "Could not submit quiz. Please try again.",
        );
      }
    } catch {
      toast.error("Failed to submit quiz. Please check your connection.");
    } finally {
      setSubmitting(false);
      setQuizState("submitted");
    }
  }

  const passed = score >= PASSING_SCORE;
  const isLastQuestion = currentQuestion === quiz.questions.length - 1;
  const currentAnswered = selectedAnswers[currentQuestion] !== null;

  // After submitting, use the captured remaining count; fall back to live value
  const remainingAfterSubmit =
    attemptsRemainingAfterSubmit !== null
      ? attemptsRemainingAfterSubmit
      : attemptsRemaining - 1;
  const showCorrectAnswers = remainingAfterSubmit <= 0;

  const cardStyle = {
    background:
      "linear-gradient(135deg, oklch(0.98 0.02 355), oklch(0.96 0.025 10))",
    boxShadow: "0 2px 12px 0 rgba(111,74,82,0.08)",
    borderLeft: "4px solid oklch(var(--gold))",
  };

  if (!identity) {
    return (
      <div
        className="mt-12 rounded-xl p-8"
        style={cardStyle}
        data-ocid="quiz.panel"
      >
        <div className="flex items-center gap-3 mb-3">
          <Lock size={22} style={{ color: "oklch(var(--gold))" }} />
          <h2
            className="font-serif text-xl font-bold"
            style={{ color: "oklch(var(--dark-section))" }}
          >
            Module Quiz
          </h2>
        </div>
        <p className="text-sm mb-5" style={{ color: "oklch(0.50 0.04 10)" }}>
          You must be logged in to take this quiz and have your score recorded.
        </p>
        <Button
          onClick={login}
          className="text-white font-semibold"
          style={{ backgroundColor: "oklch(var(--gold))" }}
          data-ocid="quiz.primary_button"
        >
          Log In to Take Quiz
        </Button>
      </div>
    );
  }

  return (
    <div
      className="mt-12 rounded-xl p-6 sm:p-8"
      style={cardStyle}
      data-ocid="quiz.panel"
    >
      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
          style={{
            backgroundColor: "oklch(0.78 0.09 355)",
            color: "oklch(0.15 0.02 10)",
          }}
        >
          ?
        </div>
        <h2
          className="font-serif text-xl font-bold"
          style={{ color: "oklch(var(--dark-section))" }}
        >
          Module {moduleId} Quiz
        </h2>
      </div>
      <p
        className="text-sm mb-6 pl-11"
        style={{ color: "oklch(0.50 0.04 10)" }}
      >
        {moduleName} — 5 questions · Passing score: 4/5 (80%)
      </p>

      <AnimatePresence mode="wait">
        {quizState === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {attemptsLoading ? (
              <p className="text-sm" style={{ color: "oklch(0.55 0.06 10)" }}>
                Loading attempt info...
              </p>
            ) : isLocked ? (
              <div
                className="flex items-start gap-3 p-4 rounded-lg"
                style={{ backgroundColor: "oklch(0.95 0.03 25)" }}
                data-ocid="quiz.error_state"
              >
                <Lock
                  size={18}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(0.55 0.12 25)" }}
                />
                <div>
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "oklch(0.35 0.08 25)" }}
                  >
                    No attempts remaining today
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "oklch(0.50 0.06 25)" }}
                  >
                    You've used all 3 attempts for this module today. Come back
                    tomorrow to try again.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div
                  className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg"
                  style={{
                    backgroundColor: "oklch(0.94 0.03 355)",
                    color: "oklch(0.40 0.07 10)",
                  }}
                >
                  <AlertCircle size={15} />
                  <span>
                    <strong>{attemptsRemaining}</strong> of {MAX_ATTEMPTS}{" "}
                    attempts remaining today
                  </span>
                </div>
                <Button
                  onClick={handleStartQuiz}
                  className="text-white font-semibold"
                  style={{ backgroundColor: "oklch(var(--gold))" }}
                  data-ocid="quiz.primary_button"
                >
                  Start Quiz
                </Button>
              </div>
            )}
          </motion.div>
        )}

        {quizState === "active" && (
          <motion.div
            key="active"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {/* Progress */}
            <div className="flex items-center justify-between mb-5">
              <span
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: "oklch(var(--gold))" }}
              >
                Question {currentQuestion + 1} of {quiz.questions.length}
              </span>
              <div className="flex gap-1">
                {quiz.questions.map((q, i) => (
                  <div
                    key={q.question.slice(0, 20)}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: i === currentQuestion ? "24px" : "8px",
                      backgroundColor:
                        selectedAnswers[i] !== null
                          ? "oklch(var(--gold))"
                          : i === currentQuestion
                            ? "oklch(0.72 0.1 355)"
                            : "oklch(0.88 0.04 355)",
                    }}
                  />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={quiz.questions[currentQuestion].question}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <p
                  className="font-semibold text-base mb-5 leading-snug"
                  style={{ color: "oklch(var(--dark-section))" }}
                >
                  {quiz.questions[currentQuestion].question}
                </p>

                <fieldset className="space-y-3 border-none p-0 m-0">
                  <legend className="sr-only">
                    {quiz.questions[currentQuestion].question}
                  </legend>
                  {quiz.questions[currentQuestion].options.map((option, i) => {
                    const isSelected = selectedAnswers[currentQuestion] === i;
                    const inputId = `quiz-m${moduleId}-q${currentQuestion}-o${i}`;
                    return (
                      <label
                        key={option}
                        htmlFor={inputId}
                        className="flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 border-2 cursor-pointer"
                        style={{
                          borderColor: isSelected
                            ? "oklch(var(--gold))"
                            : "oklch(0.9 0.04 355)",
                          backgroundColor: isSelected
                            ? "oklch(0.93 0.04 25)"
                            : "oklch(0.99 0.01 355)",
                          color: isSelected
                            ? "oklch(0.30 0.07 25)"
                            : "oklch(0.32 0.03 10)",
                        }}
                        data-ocid={`quiz.radio.${i + 1}`}
                      >
                        <input
                          type="radio"
                          id={inputId}
                          name={`quiz-m${moduleId}-q${currentQuestion}`}
                          checked={isSelected}
                          onChange={() => handleSelectAnswer(i)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center justify-center w-5 h-5 rounded-full border-2 mr-3 text-xs font-bold flex-shrink-0"
                          style={{
                            borderColor: isSelected
                              ? "oklch(var(--gold))"
                              : "oklch(0.80 0.06 355)",
                            backgroundColor: isSelected
                              ? "oklch(var(--gold))"
                              : "transparent",
                            color: isSelected ? "white" : "transparent",
                          }}
                        >
                          ✓
                        </span>
                        {option}
                      </label>
                    );
                  })}
                </fieldset>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-end mt-6 gap-3">
              {isLastQuestion ? (
                <Button
                  onClick={handleSubmit}
                  disabled={!currentAnswered || submitting}
                  className="text-white font-semibold min-w-32"
                  style={{ backgroundColor: "oklch(var(--gold))" }}
                  data-ocid="quiz.submit_button"
                >
                  {submitting ? "Submitting..." : "Submit Quiz"}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={!currentAnswered}
                  className="text-white font-semibold"
                  style={{ backgroundColor: "oklch(var(--gold))" }}
                  data-ocid="quiz.primary_button"
                >
                  Next Question
                </Button>
              )}
            </div>
          </motion.div>
        )}

        {quizState === "submitted" && (
          <motion.div
            key="submitted"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            data-ocid="quiz.success_state"
          >
            <div
              className="rounded-xl p-6 mb-6 text-center"
              style={{
                backgroundColor: passed
                  ? "oklch(0.95 0.05 150)"
                  : "oklch(0.96 0.03 25)",
                border: `2px solid ${
                  passed ? "oklch(0.65 0.15 150)" : "oklch(0.70 0.12 25)"
                }`,
              }}
            >
              {passed ? (
                <CheckCircle2
                  size={40}
                  className="mx-auto mb-3"
                  style={{ color: "oklch(0.55 0.18 150)" }}
                />
              ) : (
                <XCircle
                  size={40}
                  className="mx-auto mb-3"
                  style={{ color: "oklch(0.55 0.18 25)" }}
                />
              )}
              <p
                className="font-serif text-3xl font-bold mb-1"
                style={{
                  color: passed
                    ? "oklch(0.35 0.12 150)"
                    : "oklch(0.35 0.10 25)",
                }}
              >
                {score} / {quiz.questions.length}
              </p>
              <Badge
                className="text-sm font-semibold px-4 py-1"
                style={{
                  backgroundColor: passed
                    ? "oklch(0.55 0.18 150)"
                    : "oklch(0.55 0.18 25)",
                  color: "white",
                  border: "none",
                }}
              >
                {passed ? "PASSED" : "NOT PASSED"}
              </Badge>
              <p
                className="text-sm mt-3"
                style={{
                  color: passed
                    ? "oklch(0.40 0.10 150)"
                    : "oklch(0.42 0.08 25)",
                }}
              >
                {passed
                  ? "Excellent work! You've demonstrated strong knowledge of this module."
                  : showCorrectAnswers
                    ? "You've used all your attempts for today. Review the correct answers below and try again tomorrow."
                    : "Keep studying and try again. You need 4/5 correct answers to pass."}
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {quiz.questions.map((q, i) => {
                const isCorrect = selectedAnswers[i] === q.correctIndex;
                return (
                  <div
                    key={q.question.slice(0, 40)}
                    className="rounded-lg p-4 text-sm"
                    style={{
                      backgroundColor: isCorrect
                        ? "oklch(0.96 0.03 150)"
                        : "oklch(0.97 0.02 25)",
                      border: `1px solid ${
                        isCorrect
                          ? "oklch(0.82 0.08 150)"
                          : "oklch(0.88 0.06 25)"
                      }`,
                    }}
                  >
                    <div className="flex items-start gap-2">
                      {isCorrect ? (
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: "oklch(0.55 0.18 150)" }}
                        />
                      ) : (
                        <XCircle
                          size={15}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: "oklch(0.55 0.18 25)" }}
                        />
                      )}
                      <div>
                        <p
                          className="font-medium mb-1"
                          style={{ color: "oklch(0.25 0.03 10)" }}
                        >
                          Q{i + 1}: {q.question}
                        </p>
                        {!isCorrect && showCorrectAnswers && (
                          <p style={{ color: "oklch(0.40 0.08 150)" }}>
                            Correct: {q.options[q.correctIndex]}
                          </p>
                        )}
                        {!isCorrect && !showCorrectAnswers && (
                          <p
                            className="text-xs italic"
                            style={{ color: "oklch(0.52 0.07 25)" }}
                          >
                            Review the module and try again.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {remainingAfterSubmit > 0 && !passed && (
              <Button
                variant="outline"
                onClick={handleStartQuiz}
                className="font-semibold"
                style={{
                  borderColor: "oklch(var(--gold))",
                  color: "oklch(var(--gold))",
                }}
                data-ocid="quiz.secondary_button"
              >
                <RotateCcw size={14} className="mr-2" />
                Retake Quiz ({remainingAfterSubmit} attempts left today)
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
