import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">Welcome Back</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Log in to continue your learning journey.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
