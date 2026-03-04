import { Button } from "@/components/ui/button";

export default function VerifyEmailPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold text-surface-foreground">Verify your email</h1>
        <p className="text-sm text-muted-foreground">
          We sent a verification link to your email address.
        </p>
      </div>

      <div className="space-y-3">
        <Button className="w-full">Resend verification email</Button>
        <Button className="w-full" variant="outline">
          I have already verified
        </Button>
      </div>
    </div>
  );
}
