import { Suspense } from "react";
import LoginClient from "@/components/auth/LoginClient";

type LoginPageProps = {
  searchParams: Promise<{
    handle?: string;
    plan?: string;
    billing?: string;
    mode?: string;
  }>;
};

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const initialMode = params.mode === "signup" ? "signup" : "signin";

  return (
    <LoginClient
      initialHandle={params.handle ?? ""}
      initialPlan={params.plan ?? "free"}
      initialBilling={params.billing === "yearly" ? "yearly" : "monthly"}
      initialMode={initialMode}
    />
  );
}

function LoginFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B0B14] px-4 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/4 p-8 text-center backdrop-blur-xl">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
        <p className="mt-4 text-sm text-slate-300">Loading sign-in...</p>
      </div>
    </div>
  );
}

export default function LoginPage(props: LoginPageProps) {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginContent {...props} />
    </Suspense>
  );
}
