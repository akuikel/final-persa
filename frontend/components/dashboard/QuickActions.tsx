'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Phone, Zap } from 'lucide-react';

interface QuickActionsProps {
  onSetMessage: (message: string) => void;
  isMobileSticky?: boolean;
}

export function QuickActions({ onSetMessage, isMobileSticky = false }: QuickActionsProps) {
  if (isMobileSticky) {
    // Mobile sticky version - horizontal layout with compact buttons
    return (
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-shrink-0 bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700"
          onClick={() => onSetMessage("Schedule a doctor's appointment for next week")}
        >
          <Calendar className="mr-2 h-4 w-4" />
          Schedule
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-shrink-0 bg-green-50 hover:bg-green-100 border-green-200 text-green-700"
          onClick={() => onSetMessage('Call my internet provider and negotiate a better rate')}
        >
          <Phone className="mr-2 h-4 w-4" />
          Negotiate
        </Button>
      </div>
    );
  }

  // Desktop version - improved spacing and cleaner layout
  return (
    <Card className="shadow-lg border-0">
      <CardContent className="pt-0 px-6 pb-6">
        <div className="flex flex-col gap-4">
          <Button
            variant="outline"
            className="h-auto p-4 justify-start bg-card hover:bg-accent/50 border-border group rounded-xl"
            onClick={() => onSetMessage("Schedule a doctor's appointment for next week")}
          >
            <div className="p-2 mr-4 bg-muted rounded-lg flex-shrink-0">
              <Calendar className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="text-left min-w-0 flex-1">
              <div className="font-bold text-sm text-foreground leading-tight">Schedule Appointment</div>
              <div className="text-xs text-muted-foreground mt-1">Book your medical visits automatically</div>
            </div>
          </Button>

          <Button
            variant="outline"
            className="h-auto p-4 justify-start bg-card hover:bg-accent/50 border-border group rounded-xl"
            onClick={() => onSetMessage('Call my internet provider and negotiate a better rate')}
          >
            <div className="p-2 mr-4 bg-muted rounded-lg flex-shrink-0">
              <Phone className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="text-left min-w-0 flex-1">
              <div className="font-bold text-sm text-foreground leading-tight">Negotiate Bills</div>
              <div className="text-xs text-muted-foreground mt-1">Lower your monthly service costs</div>
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}