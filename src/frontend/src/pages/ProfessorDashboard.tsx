import type { AllScoresResult, WaiverRecord } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { modules } from "@/data/modules";
import { useActor } from "@/hooks/useActor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BarChart3, FileText, ShieldAlert, Trophy, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const ADMIN_USER = "Kareesha17";
const ADMIN_PASS = "Family17@";

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp / BigInt(1_000_000));
  const d = new Date(ms);
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function truncatePrincipal(principal: string): string {
  if (principal.length <= 16) return principal;
  return `${principal.slice(0, 8)}\u2026${principal.slice(-5)}`;
}

function PaymentApprovalsTab({ isProfAuth }: { isProfAuth: boolean }) {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const { data: pendingPayments = [], isLoading: pendingLoading } = useQuery<
    WaiverRecord[]
  >({
    queryKey: ["pendingPayments"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as any).adminGetPendingPayments(ADMIN_USER, ADMIN_PASS);
    },
    enabled: !!actor && !isFetching && isProfAuth,
  });

  const approveMutation = useMutation({
    mutationFn: async (principal: import("@dfinity/principal").Principal) => {
      if (!actor) throw new Error("No actor");
      await (actor as any).adminApprovePayment(
        ADMIN_USER,
        ADMIN_PASS,
        principal,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendingPayments"] });
    },
  });

  const cardStyle = {
    background:
      "linear-gradient(145deg, oklch(0.99 0.005 350), oklch(0.98 0.015 355))",
    border: "1px solid oklch(0.90 0.04 355)",
    boxShadow: "0 2px 16px 0 oklch(0.75 0.08 355 / 0.08)",
  };

  return (
    <TabsContent value="payments">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-xl overflow-hidden"
        style={cardStyle}
        data-ocid="dashboard.table"
      >
        {pendingLoading ? (
          <div className="p-12 text-center" data-ocid="dashboard.loading_state">
            <p style={{ color: "oklch(0.55 0.06 10)" }}>
              Loading pending approvals…
            </p>
          </div>
        ) : pendingPayments.length === 0 ? (
          <div className="p-12 text-center" data-ocid="dashboard.empty_state">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "oklch(0.92 0.05 355)" }}
            >
              <span className="text-2xl">✓</span>
            </div>
            <p
              className="font-semibold text-sm"
              style={{ color: "oklch(0.45 0.05 10)" }}
            >
              No pending approvals
            </p>
            <p
              className="text-xs mt-1"
              style={{ color: "oklch(0.60 0.04 10)" }}
            >
              All enrolled students have been approved.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow
                style={{
                  backgroundColor: "oklch(0.94 0.03 355)",
                  borderColor: "oklch(0.90 0.04 355)",
                }}
              >
                {["Full Name", "Principal ID", "Date Signed", "Action"].map(
                  (h) => (
                    <TableHead
                      key={h}
                      className="font-semibold text-xs uppercase tracking-wider"
                      style={{ color: "oklch(0.40 0.06 10)" }}
                    >
                      {h}
                    </TableHead>
                  ),
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingPayments.map((w, idx) => (
                <TableRow
                  key={w.principal.toString()}
                  style={{ borderColor: "oklch(0.93 0.03 355)" }}
                  data-ocid="dashboard.row"
                >
                  <TableCell
                    className="font-semibold text-sm"
                    style={{ color: "oklch(0.25 0.04 10)" }}
                  >
                    {w.name}
                  </TableCell>
                  <TableCell
                    className="font-mono text-xs"
                    style={{ color: "oklch(0.45 0.04 10)" }}
                  >
                    {w.principal.toString().slice(0, 12)}…
                    {w.principal.toString().slice(-6)}
                  </TableCell>
                  <TableCell
                    className="text-xs"
                    style={{ color: "oklch(0.55 0.04 10)" }}
                    data-ocid={`dashboard.item.${idx + 1}`}
                  >
                    {new Date(
                      Number(w.timestamp / BigInt(1_000_000)),
                    ).toLocaleDateString("en-CA", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      className="text-white font-semibold gap-1"
                      style={{ backgroundColor: "oklch(0.52 0.18 150)" }}
                      disabled={approveMutation.isPending}
                      onClick={() => approveMutation.mutate(w.principal)}
                      data-ocid="dashboard.primary_button"
                    >
                      Approve
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </motion.div>
      <p className="text-xs mt-4" style={{ color: "oklch(0.65 0.04 10)" }}>
        {pendingPayments.length} student
        {pendingPayments.length !== 1 ? "s" : ""} awaiting approval
      </p>
    </TabsContent>
  );
}

export function ProfessorDashboard() {
  const { actor, isFetching } = useActor();

  const [isProfAuth, setIsProfAuth] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const [passFilter, setPassFilter] = useState<string>("all");

  const { data: allScores = [], isLoading: scoresLoading } = useQuery<
    AllScoresResult[]
  >({
    queryKey: ["allScores"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as any).adminGetAllScores(ADMIN_USER, ADMIN_PASS);
    },
    enabled: !!actor && !isFetching && isProfAuth,
  });

  const { data: signedWaivers = [], isLoading: waiversLoading } = useQuery<
    WaiverRecord[]
  >({
    queryKey: ["signedWaivers"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as any).adminGetSignedWaivers(ADMIN_USER, ADMIN_PASS);
    },
    enabled: !!actor && !isFetching && isProfAuth,
  });

  const cardStyle = {
    background:
      "linear-gradient(135deg, oklch(0.98 0.02 355), oklch(0.96 0.025 10))",
    boxShadow: "0 2px 12px 0 rgba(111,74,82,0.08)",
  };

  const handleProfLogin = () => {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      setIsProfAuth(true);
      setLoginError("");
    } else {
      setLoginError("Invalid credentials. Please try again.");
    }
  };

  // Step 1: Professor username/password gate
  if (!isProfAuth) {
    return (
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ backgroundColor: "oklch(var(--background))" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-10 max-w-md w-full"
          style={cardStyle}
          data-ocid="dashboard.panel"
        >
          <div className="text-center mb-8">
            <ShieldAlert
              size={48}
              className="mx-auto mb-4"
              style={{ color: "oklch(var(--gold))" }}
            />
            <h1
              className="font-serif text-2xl font-bold mb-1"
              style={{ color: "oklch(var(--dark-section))" }}
            >
              Professor Dashboard
            </h1>
            <p className="text-sm" style={{ color: "oklch(0.50 0.04 10)" }}>
              Sign in with your professor credentials
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="prof-username" className="text-sm font-semibold">
                Username
              </Label>
              <Input
                id="prof-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                data-ocid="dashboard.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-password" className="text-sm font-semibold">
                Password
              </Label>
              <Input
                id="prof-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                onKeyDown={(e) => e.key === "Enter" && handleProfLogin()}
                data-ocid="dashboard.input"
              />
            </div>

            {loginError && (
              <p
                className="text-xs text-red-600"
                data-ocid="dashboard.error_state"
              >
                {loginError}
              </p>
            )}

            <Button
              onClick={handleProfLogin}
              className="w-full text-white font-semibold"
              style={{ backgroundColor: "oklch(var(--gold))" }}
              data-ocid="dashboard.primary_button"
            >
              Log In as Professor
            </Button>
          </div>
        </motion.div>
      </main>
    );
  }

  const filteredScores = allScores.filter((s) => {
    const modMatch =
      moduleFilter === "all" || String(s.moduleId) === moduleFilter;
    const passMatch =
      passFilter === "all" ||
      (passFilter === "passing" && s.passed) ||
      (passFilter === "failing" && !s.passed);
    return modMatch && passMatch;
  });

  const totalAttempts = allScores.length;
  const passingAttempts = allScores.filter((s) => s.passed).length;
  const passRate =
    totalAttempts > 0 ? Math.round((passingAttempts / totalAttempts) * 100) : 0;
  const uniqueStudents = new Set(allScores.map((s) => s.student.toString()))
    .size;

  const stats = [
    {
      label: "Total Attempts",
      value: totalAttempts,
      Icon: BarChart3,
      color: "oklch(0.68 0.12 25)",
    },
    {
      label: "Pass Rate",
      value: `${passRate}%`,
      Icon: Trophy,
      color: "oklch(0.55 0.18 150)",
    },
    {
      label: "Unique Students",
      value: uniqueStudents,
      Icon: Users,
      color: "oklch(0.60 0.12 270)",
    },
  ];

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "oklch(var(--background))" }}
    >
      <div
        className="py-10 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.72 0.10 355), oklch(0.65 0.13 340))",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-1"
            style={{ color: "oklch(0.95 0.05 55)" }}
          >
            Majesty Waxing Training
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Professor Dashboard
          </h1>
          <p className="text-white/70 text-sm mt-1">
            Review student quiz scores, performance, and signed waivers
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-xl p-5 flex items-center gap-4"
              style={cardStyle}
              data-ocid="dashboard.card"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                <stat.Icon size={22} style={{ color: stat.color }} />
              </div>
              <div>
                <p
                  className="text-2xl font-bold font-serif"
                  style={{ color: "oklch(var(--dark-section))" }}
                >
                  {scoresLoading ? "—" : stat.value}
                </p>
                <p
                  className="text-xs font-medium"
                  style={{ color: "oklch(0.55 0.06 10)" }}
                >
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="scores">
          <TabsList className="mb-6">
            <TabsTrigger value="scores" data-ocid="dashboard.tab">
              Quiz Scores
            </TabsTrigger>
            <TabsTrigger value="waivers" data-ocid="dashboard.tab">
              Signed Waivers
            </TabsTrigger>
            <TabsTrigger value="payments" data-ocid="dashboard.tab">
              Payment Approvals
            </TabsTrigger>
          </TabsList>

          {/* Quiz Scores Tab */}
          <TabsContent value="scores">
            <div className="flex flex-wrap gap-3 mb-5">
              <Select value={moduleFilter} onValueChange={setModuleFilter}>
                <SelectTrigger className="w-52" data-ocid="dashboard.select">
                  <SelectValue placeholder="Filter by module" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Modules</SelectItem>
                  {modules.map((m) => (
                    <SelectItem key={m.id} value={String(m.id)}>
                      Module {m.id}: {m.title.slice(0, 30)}
                      {m.title.length > 30 ? "\u2026" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={passFilter} onValueChange={setPassFilter}>
                <SelectTrigger className="w-40" data-ocid="dashboard.select">
                  <SelectValue placeholder="Pass / Fail" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Results</SelectItem>
                  <SelectItem value="passing">Passing Only</SelectItem>
                  <SelectItem value="failing">Failing Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="rounded-xl overflow-hidden"
              style={cardStyle}
              data-ocid="dashboard.table"
            >
              {scoresLoading ? (
                <div
                  className="p-12 text-center"
                  data-ocid="dashboard.loading_state"
                >
                  <p style={{ color: "oklch(0.55 0.06 10)" }}>
                    Loading scores…
                  </p>
                </div>
              ) : filteredScores.length === 0 ? (
                <div
                  className="p-12 text-center"
                  data-ocid="dashboard.empty_state"
                >
                  <Trophy
                    size={40}
                    className="mx-auto mb-3"
                    style={{ color: "oklch(0.80 0.06 355)" }}
                  />
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "oklch(0.45 0.05 10)" }}
                  >
                    No quiz attempts found
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "oklch(0.60 0.04 10)" }}
                  >
                    {allScores.length === 0
                      ? "Students haven't taken any quizzes yet."
                      : "No results match your current filters."}
                  </p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow
                      style={{
                        backgroundColor: "oklch(0.94 0.03 355)",
                        borderColor: "oklch(0.90 0.04 355)",
                      }}
                    >
                      {["Student", "Module", "Score", "Result", "Date"].map(
                        (h) => (
                          <TableHead
                            key={h}
                            className="font-semibold text-xs uppercase tracking-wider"
                            style={{ color: "oklch(0.40 0.06 10)" }}
                          >
                            {h}
                          </TableHead>
                        ),
                      )}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredScores.map((s, idx) => (
                      <TableRow
                        key={`${s.student.toString()}-${s.moduleId}-${s.timestamp}`}
                        style={{ borderColor: "oklch(0.93 0.03 355)" }}
                        data-ocid="dashboard.row"
                      >
                        <TableCell
                          className="font-mono text-xs"
                          style={{ color: "oklch(0.45 0.04 10)" }}
                        >
                          {truncatePrincipal(s.student.toString())}
                        </TableCell>
                        <TableCell
                          className="text-sm"
                          style={{ color: "oklch(0.32 0.03 10)" }}
                        >
                          <span className="font-semibold">
                            Module {Number(s.moduleId)}
                          </span>
                          <span
                            className="block text-xs mt-0.5"
                            style={{ color: "oklch(0.55 0.04 10)" }}
                          >
                            {modules.find((m) => m.id === Number(s.moduleId))
                              ?.title ?? ""}
                          </span>
                        </TableCell>
                        <TableCell
                          className="font-bold text-sm"
                          style={{ color: "oklch(var(--dark-section))" }}
                        >
                          {Number(s.score)}/{Number(s.totalQuestions)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className="text-xs font-semibold px-2.5 py-0.5"
                            style={{
                              backgroundColor: s.passed
                                ? "oklch(0.55 0.18 150)"
                                : "oklch(0.55 0.18 25)",
                              color: "white",
                              border: "none",
                            }}
                            data-ocid={`dashboard.item.${idx + 1}`}
                          >
                            {s.passed ? "PASS" : "FAIL"}
                          </Badge>
                        </TableCell>
                        <TableCell
                          className="text-xs"
                          style={{ color: "oklch(0.55 0.04 10)" }}
                        >
                          {formatDate(s.timestamp)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </motion.div>
            <p
              className="text-xs mt-4"
              style={{ color: "oklch(0.65 0.04 10)" }}
            >
              Showing {filteredScores.length} of {totalAttempts} total attempt
              {totalAttempts !== 1 ? "s" : ""}
            </p>
          </TabsContent>

          {/* Signed Waivers Tab */}
          <TabsContent value="waivers">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-xl overflow-hidden"
              style={cardStyle}
              data-ocid="dashboard.table"
            >
              {waiversLoading ? (
                <div
                  className="p-12 text-center"
                  data-ocid="dashboard.loading_state"
                >
                  <p style={{ color: "oklch(0.55 0.06 10)" }}>
                    Loading waivers…
                  </p>
                </div>
              ) : signedWaivers.length === 0 ? (
                <div
                  className="p-12 text-center"
                  data-ocid="dashboard.empty_state"
                >
                  <FileText
                    size={40}
                    className="mx-auto mb-3"
                    style={{ color: "oklch(0.80 0.06 355)" }}
                  />
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "oklch(0.45 0.05 10)" }}
                  >
                    No waivers signed yet.
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "oklch(0.60 0.04 10)" }}
                  >
                    Signed enrollment agreements will appear here.
                  </p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow
                      style={{
                        backgroundColor: "oklch(0.94 0.03 355)",
                        borderColor: "oklch(0.90 0.04 355)",
                      }}
                    >
                      {["Full Name", "Principal ID", "Date Signed"].map((h) => (
                        <TableHead
                          key={h}
                          className="font-semibold text-xs uppercase tracking-wider"
                          style={{ color: "oklch(0.40 0.06 10)" }}
                        >
                          {h}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {signedWaivers.map((w, idx) => (
                      <TableRow
                        key={`${w.principal.toString()}-${w.timestamp}`}
                        style={{ borderColor: "oklch(0.93 0.03 355)" }}
                        data-ocid="dashboard.row"
                      >
                        <TableCell
                          className="font-semibold text-sm"
                          style={{ color: "oklch(0.25 0.04 10)" }}
                        >
                          {w.name}
                        </TableCell>
                        <TableCell
                          className="font-mono text-xs"
                          style={{ color: "oklch(0.45 0.04 10)" }}
                        >
                          {truncatePrincipal(w.principal.toString())}
                        </TableCell>
                        <TableCell
                          className="text-xs"
                          style={{ color: "oklch(0.55 0.04 10)" }}
                          data-ocid={`dashboard.item.${idx + 1}`}
                        >
                          {formatDate(w.timestamp)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </motion.div>
            <p
              className="text-xs mt-4"
              style={{ color: "oklch(0.65 0.04 10)" }}
            >
              {signedWaivers.length} enrollment agreement
              {signedWaivers.length !== 1 ? "s" : ""} on file
            </p>
          </TabsContent>
          {/* Payment Approvals Tab */}
          <PaymentApprovalsTab isProfAuth={isProfAuth} />
        </Tabs>
      </div>
    </main>
  );
}
