import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WaiverModal } from "@/components/WaiverModal";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { useActor } from "@/hooks/useActor";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { CertificatePage } from "@/pages/CertificatePage";
import { HomePage } from "@/pages/HomePage";
import { ModulePage } from "@/pages/ModulePage";
import { ProfessorDashboard } from "@/pages/ProfessorDashboard";
import { useQuery } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Copy } from "lucide-react";
import { useState } from "react";

function PaymentPendingScreen() {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText("reesha17@outlook.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: "oklch(0.97 0.01 350 / 0.95)" }}
    >
      <div
        className="max-w-md w-full rounded-2xl p-8 text-center shadow-xl"
        style={{
          background:
            "linear-gradient(145deg, oklch(0.99 0.01 350), oklch(0.97 0.025 355))",
          border: "1px solid oklch(0.88 0.06 355)",
        }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ backgroundColor: "oklch(0.92 0.05 355)" }}
        >
          <span className="text-3xl">⏳</span>
        </div>
        <h2
          className="font-serif text-2xl font-bold mb-3"
          style={{ color: "oklch(0.22 0.04 10)" }}
        >
          Enrollment Under Review
        </h2>
        <p
          className="text-sm leading-relaxed mb-6"
          style={{ color: "oklch(0.45 0.05 10)" }}
        >
          Your enrollment application has been received. Once your e-transfer
          payment has been confirmed, your professor will approve your access
          and you will be able to begin the course modules.
        </p>
        <div
          className="rounded-xl p-4 mb-6 text-left"
          style={{
            backgroundColor: "oklch(0.94 0.04 355)",
            border: "1px solid oklch(0.88 0.06 355)",
          }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-wider mb-1"
            style={{ color: "oklch(0.55 0.08 355)" }}
          >
            Payment Instructions
          </p>
          <p
            className="text-sm font-bold mb-1"
            style={{ color: "oklch(0.22 0.04 10)" }}
          >
            50 via Interac E-Transfer
          </p>
          <p className="text-sm" style={{ color: "oklch(0.45 0.05 10)" }}>
            Send to: <span className="font-semibold">reesha17@outlook.com</span>
          </p>
          <p className="text-xs mt-2" style={{ color: "oklch(0.60 0.04 10)" }}>
            Include your full name in the transfer notes.
          </p>
        </div>
        <Button
          onClick={handleCopy}
          className="w-full gap-2 font-semibold text-white"
          style={{ backgroundColor: "oklch(0.60 0.16 340)" }}
          data-ocid="payment_pending.primary_button"
        >
          <Copy size={15} />
          {copied ? "Copied!" : "Copy E-Transfer Address"}
        </Button>
        <p className="text-xs mt-4" style={{ color: "oklch(0.65 0.04 10)" }}>
          Questions? Contact us at{" "}
          <a href="mailto:kareeshac177@gmail.com" className="underline">
            kareeshac177@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}

function RootLayout() {
  const { identity } = useInternetIdentity();
  const { actor, isFetching } = useActor();
  const [waiverDone, setWaiverDone] = useState(false);

  const { data: isAdmin } = useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && !!identity,
  });

  const { data: isPaymentApproved } = useQuery<boolean>({
    queryKey: ["isPaymentApproved"],
    queryFn: async () => {
      if (!actor) return false;
      return (actor as any).isPaymentApproved();
    },
    enabled: !!actor && !isFetching && !!identity && waiverDone,
  });

  const showPaymentPending =
    !!identity &&
    waiverDone &&
    isAdmin === false &&
    isPaymentApproved === false;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <Toaster richColors position="bottom-right" />
      {identity && !waiverDone && !isFetching && actor && (
        <WaiverModal onSigned={() => setWaiverDone(true)} />
      )}
      {showPaymentPending && <PaymentPendingScreen />}
    </div>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const moduleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/module/$moduleId",
  component: ModulePage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: ProfessorDashboard,
});

const certificateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/certificate",
  component: CertificatePage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  moduleRoute,
  dashboardRoute,
  certificateRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
