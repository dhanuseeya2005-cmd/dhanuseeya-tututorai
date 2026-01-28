import { AiTutorMatchForm } from "@/components/tutors/ai-tutor-match-form";
import { getTutorMatches } from "./actions";

export default function AiTutorMatchPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">AI Tutor Match</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us what you need and our AI will find the perfect tutor for you based on your unique learning style and requirements.
          </p>
        </div>
        
        <AiTutorMatchForm action={getTutorMatches} />
      </div>
    </div>
  );
}
