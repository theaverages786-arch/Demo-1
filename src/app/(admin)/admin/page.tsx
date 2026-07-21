import { Card, CardBody } from "@/components/ui/Card";

export default function AdminDashboardPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <Card className="w-full max-w-sm">
        <CardBody className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="font-display text-xl font-bold text-primary">NanStack</p>
          <h1 className="font-display text-2xl font-semibold text-surface">Dashboard</h1>
          <p className="text-sm text-neutral-500">Coming in Phase 3</p>
        </CardBody>
      </Card>
    </main>
  );
}
