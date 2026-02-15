'use client';

import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

import {
  Info,
  IdentificationCard,
  ShieldCheck,
  Fingerprint,
  WarningCircle,
  CircleNotch,
  ArrowRight,
} from '@phosphor-icons/react';

export default function StepInstructions({
  loading,
  onStart,
}: {
  loading: boolean;
  onStart: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const instructions = [
    {
      icon: IdentificationCard,
      title: 'Aadhaar verification required',
      desc: 'Keep your Aadhaar number ready for identity verification',
    },

    {
      icon: ShieldCheck,
      title: 'OTP authentication',
      desc: 'A secure OTP will be sent to your registered mobile number',
    },

    {
      icon: Fingerprint,
      title: 'Biometric capture',
      desc: 'Fingerprint and facial capture will be required',
    },

    {
      icon: WarningCircle,
      title: 'Do not refresh or close',
      desc: 'Closing the browser may interrupt your enrollment session',
    },
  ];

  return (
    <div
      className={`
      flex flex-col justify-between h-full
      transition-all duration-500 ease-out
      ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}
      `}
    >
      {/* Header Section */}

      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Info size={18} weight="fill" />
            </div>

            <div>
              <h2 className="font-semibold text-lg tracking-tight">
                Before you begin
              </h2>

              <p className="text-sm text-muted-foreground">
                Please review the requirements carefully
              </p>
            </div>
          </div>

          <Badge variant="secondary" className="gap-1.5">
            <ShieldCheck size={14} />
            Secure
          </Badge>
        </div>

        <Separator />
      </div>

      {/* Instructions Grid */}

      <div className="grid gap-3 mt-5">
        {instructions.map((item, i) => {
          const Icon = item.icon;

          return (
            <Card
              key={i}
              className="
              p-4 flex gap-4 items-start
              transition-all duration-200
              hover:shadow-sm
              hover:border-primary/30
              hover:bg-accent/30
              cursor-default
              "
            >
              <div
                className="
                mt-0.5 p-2 rounded-md
                bg-primary/10
                text-primary
                transition-transform duration-200
                group-hover:scale-105
                "
              >
                <Icon size={18} />
              </div>

              <div>
                <p className="font-medium text-sm">{item.title}</p>

                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Start Button */}

      <div className="pt-6">
        <Button
          onClick={onStart}
          disabled={loading}
          size="lg"
          className="
          w-full h-11
          font-medium
          transition-all duration-200
          active:scale-[0.98]
          "
        >
          {loading ? (
            <>
              <CircleNotch size={18} className="animate-spin mr-2" />
              Preparing secure session...
            </>
          ) : (
            <>
              Start Enrollment
              <ArrowRight size={18} className="ml-2" />
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center mt-3">
          Your data is securely encrypted and protected
        </p>
      </div>
    </div>
  );
}
