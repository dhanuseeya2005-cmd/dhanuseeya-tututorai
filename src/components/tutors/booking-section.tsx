"use client";

import React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

export function BookingSection() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const { toast } = useToast();

  const handleBooking = () => {
    toast({
      title: "Session Booked!",
      description: `Your session for ${date?.toLocaleDateString()} has been confirmed.`,
      className: "bg-primary border-primary text-primary-foreground",
    });
  };
  
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5" />
          Book a Session
        </CardTitle>
        <CardDescription>Select a date to schedule your session.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
          className="rounded-md border"
        />
        <Button onClick={handleBooking} size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-md transition-transform hover:scale-105">
          Confirm Booking
        </Button>
      </CardContent>
    </Card>
  );
}
