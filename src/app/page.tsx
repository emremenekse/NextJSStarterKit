import Link from "next/link";
import { UiShowcase } from "@/components/showcase/ui-showcase";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h1 className="text-2xl font-semibold">Next.js Starter Kit</h1>
            <ThemeToggle />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Ready-to-use UI primitives and auth boilerplate. Start from the examples below.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            <Link className="text-foreground underline" href="/login">
              /login
            </Link>
            <Link className="text-foreground underline" href="/register">
              /register
            </Link>
            <Link className="text-foreground underline" href="/verify-email">
              /verify-email
            </Link>
            <Link className="text-foreground underline" href="/forgot-password">
              /forgot-password
            </Link>
            <Link className="text-foreground underline" href="/reset-password">
              /reset-password
            </Link>
          </div>
        </div>
        <UiShowcase />
      </main>
    </div>
  );
}
