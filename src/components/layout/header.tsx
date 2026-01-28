import Link from 'next/link';
import { BookOpenCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BookOpenCheck className="h-6 w-6 text-primary" />
          <span className="font-bold inline-block font-headline text-lg">
            EduConnect
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link
            href="/"
            className="transition-colors hover:text-primary"
          >
            Find a Tutor
          </Link>
          <Link
            href="/tutor-match"
            className="transition-colors hover:text-primary"
          >
            AI Tutor Match
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost">Log In</Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Sign Up</Button>
        </div>
      </div>
    </header>
  );
}
