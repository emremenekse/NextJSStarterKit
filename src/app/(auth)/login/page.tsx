import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold text-surface-foreground">Sign in</h1>
        <p className="text-sm text-muted-foreground">Access your account</p>
      </div>

      <form className="space-y-3">
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <div className="text-right">
          <Link href="/forgot-password" className="text-xs text-muted-foreground underline">
            Forgot password?
          </Link>
        </div>
        <Button className="w-full">Sign in</Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        No account?{" "}
        <Link href="/register" className="font-medium text-surface-foreground underline">
          Create one
        </Link>
      </p>
    </div>
  );
}
