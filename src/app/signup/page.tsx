import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">Create an Account</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Join EduConnect to find the perfect tutor for you.
          </p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}
