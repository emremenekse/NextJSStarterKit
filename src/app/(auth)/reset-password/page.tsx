import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ResetPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold text-surface-foreground">Reset password</h1>
        <p className="text-sm text-muted-foreground">Set your new password to continue.</p>
      </div>

      <form className="space-y-3">
        <Input type="password" placeholder="New password" />
        <Input type="password" placeholder="Confirm new password" />
        <Button className="w-full">Save new password</Button>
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
