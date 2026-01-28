import Image from 'next/image';
import { getTutorById, type Tutor } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, BookOpen, Award, User, MessageSquare } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { BookingSection } from '@/components/tutors/booking-section';

function Rating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < Math.round(rating) ? 'text-yellow-500 fill-yellow-400' : 'text-muted-foreground/50'}`}
        />
      ))}
    </div>
  );
}

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = getTutorById(params.id);

  if (!tutor) {
    notFound();
  }

  const placeholderImage = PlaceHolderImages.find(p => p.id === tutor.imageId);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2 space-y-8">
          <Card className="overflow-hidden">
            <CardHeader className="p-0">
              {placeholderImage && (
                <div className="relative w-full aspect-[2/1]">
                  <Image
                    src={placeholderImage.imageUrl.replace('/400/400', '/800/400')}
                    alt={`Profile of ${tutor.name}`}
                    fill
                    className="object-cover"
                    data-ai-hint={placeholderImage.imageHint}
                  />
                </div>
              )}
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-6">
                  <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-background -mt-20 sm:-mt-24 shrink-0 shadow-lg">
                      {placeholderImage && (
                          <Image
                              src={placeholderImage.imageUrl}
                              alt={tutor.name}
                              fill
                              className="rounded-full object-cover"
                              data-ai-hint={placeholderImage.imageHint}
                          />
                      )}
                  </div>
                  <div className="flex-grow pt-2">
                      <h1 className="text-3xl font-bold font-headline">{tutor.name}</h1>
                      <p className="text-muted-foreground mt-1">{tutor.headline}</p>
                      <div className="flex items-center gap-2 mt-2">
                          <Rating rating={tutor.rating} />
                          <span className="text-muted-foreground text-sm">({tutor.reviews.length} reviews)</span>
                      </div>
                  </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><User className="w-5 h-5"/> About Me</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 leading-relaxed">{tutor.bio}</p>
            </CardContent>
          </Card>

          <div className="grid sm:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BookOpen className="w-5 h-5"/> Subjects</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {tutor.subjects.map(subject => <Badge key={subject} variant="secondary">{subject}</Badge>)}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Award className="w-5 h-5"/> Qualifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-1 text-foreground/80">
                  {tutor.qualifications.map(q => <li key={q}>{q}</li>)}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MessageSquare className="w-5 h-5" /> Student Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {tutor.reviews.map((review, index) => (
                <div key={index}>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>{review.studentName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{review.studentName}</p>
                        <Rating rating={review.rating} />
                      </div>
                      <p className="text-foreground/80 mt-1">"{review.comment}"</p>
                    </div>
                  </div>
                  {index < tutor.reviews.length - 1 && <Separator className="mt-6" />}
                </div>
              ))}
            </CardContent>
          </Card>

        </div>
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <BookingSection />
          </div>
        </div>
      </div>
    </div>
  );
}
