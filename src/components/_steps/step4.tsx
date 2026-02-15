'use client';

import { CheckCircle } from '@phosphor-icons/react';

import { Card, CardContent } from '@/components/ui/card';

import { Button } from '@/components/ui/button';

export default function StepComplete({ onFinish }: { onFinish: () => void }) {
  return (
    <div className="flex items-center justify-center h-full">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center space-y-6">
          <CheckCircle size={64} className="mx-auto text-green-600" />

          <div>
            <h2 className="text-xl font-semibold">Enrollment Complete</h2>

            <p className="text-muted-foreground mt-2">
              Your identity verification has been successfully completed.
            </p>
          </div>

          <Button className="w-full" onClick={onFinish}>
            Go to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
