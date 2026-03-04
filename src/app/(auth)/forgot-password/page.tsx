import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold text-surface-foreground">Forgot password</h1>
        <p className="text-sm text-muted-foreground">
          Enter your email and we will send a reset link.
        </p>
      </div>

      <form className="space-y-3">
        <Input type="email" placeholder="Email" />
        <Button className="w-full">Send reset link</Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Back to{" "}
        <Link href="/login" className="font-medium text-surface-foreground underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
