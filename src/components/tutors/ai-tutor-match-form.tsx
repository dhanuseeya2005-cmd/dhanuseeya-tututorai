'use client';

import { useFormState, useFormStatus } from 'react-dom';
import type { AITutorMatchOutput } from '@/ai/flows/ai-tutor-match';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Sparkles, Loader2, AlertCircle, TrendingUp, Info } from 'lucide-react';

const initialState = {
  matches: null,
  error: null,
  message: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Find My Tutor
    </Button>
  );
}

export function AiTutorMatchForm({ action }: { action: (prevState: any, formData: FormData) => Promise<any> }) {
  const [state, formAction] = useFormState(action, initialState);

  return (
    <>
      <Card className="shadow-lg">
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Your Learning Needs</CardTitle>
            <CardDescription>Provide details below for the best match.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" name="subject" placeholder="e.g., Algebra, Spanish, Piano" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="learningStyle">Preferred Learning Style</Label>
                <Select name="learningStyle" required>
                  <SelectTrigger id="learningStyle">
                    <SelectValue placeholder="Select a style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="visual">Visual (Graphs, diagrams)</SelectItem>
                    <SelectItem value="auditory">Auditory (Listening, discussing)</SelectItem>
                    <SelectItem value="kinesthetic">Kinesthetic (Hands-on, interactive)</SelectItem>
                    <SelectItem value="reading-writing">Reading/Writing (Notes, texts)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="additionalRequirements">Additional Requirements (Optional)</Label>
              <Textarea
                id="additionalRequirements"
                name="additionalRequirements"
                placeholder="e.g., 'I need help preparing for an exam', 'I prefer a tutor available on weekends'"
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      <div className="mt-8">
        {state.error && (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                    {state.error}
                    {state.issues && (
                        <ul className="list-disc pl-5 mt-2">
                            {state.issues.map((issue: string, i: number) => <li key={i}>{issue}</li>)}
                        </ul>
                    )}
                </AlertDescription>
            </Alert>
        )}
        {state.message && (
            <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Information</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
        )}
        {state.matches && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center font-headline">Your Top Tutor Matches!</h2>
            {state.matches.tutorMatches.map((match: any, index: number) => (
              <Card key={index} className="transition-all hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>{match.tutorName}</CardTitle>
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <TrendingUp className="h-5 w-5"/>
                    <span>{match.matchScore}% Match</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{match.tutorDescription}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
