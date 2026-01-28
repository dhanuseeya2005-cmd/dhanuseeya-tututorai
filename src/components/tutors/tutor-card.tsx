import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import type { Tutor } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function TutorCard({ tutor }: { tutor: Tutor }) {
  const placeholderImage = PlaceHolderImages.find(p => p.id === tutor.imageId);

  return (
    <Link href={`/tutors/${tutor.id}`} className="block group">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          {placeholderImage ? (
            <div className="aspect-square relative">
              <Image
                src={placeholderImage.imageUrl}
                alt={`Portrait of ${tutor.name}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={placeholderImage.imageHint}
              />
            </div>
          ) : (
             <div className="aspect-square bg-secondary flex items-center justify-center">
                <span className="text-muted-foreground">No Image</span>
             </div>
          )}
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <h3 className="font-bold font-headline text-lg">{tutor.name}</h3>
            <div className="flex items-center gap-1 text-sm shrink-0">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-500" />
              <span className="font-semibold">{tutor.rating.toFixed(1)}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{tutor.headline}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {tutor.subjects.slice(0, 2).map((subject) => (
              <Badge key={subject} variant="secondary">{subject}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
