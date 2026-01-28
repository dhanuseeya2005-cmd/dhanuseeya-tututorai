import Link from 'next/link';
import { tutors } from '@/lib/data';
import { TutorCard } from '@/components/tutors/tutor-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function Home() {
  return (
    <>
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter mb-4">
            Unlock Your Potential
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
            Connect with expert tutors who are passionate about helping you succeed.
            Personalized learning, right at your fingertips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg transition-transform hover:scale-105">
              <Link href="/tutor-match">Find Your Perfect Match with AI</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h2 className="text-3xl font-bold font-headline">Explore Our Tutors</h2>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search by subject (e.g. Math, Science...)" className="pl-12 h-12 text-base" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {tutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      </section>
    </>
  );
}
