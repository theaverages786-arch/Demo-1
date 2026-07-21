import { Card, CardBody } from "@/components/ui/Card";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4">
      <Card className="w-full max-w-sm border-white/10 bg-white/5 shadow-none">
        <CardBody className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="font-display text-xl font-bold text-primary-light">NanStack</p>
          <h1 className="font-display text-2xl font-semibold text-white">Admin Login</h1>
          <p className="text-sm text-white/50">Coming in Phase 3</p>
        </CardBody>
      </Card>
    </main>
  );
}
