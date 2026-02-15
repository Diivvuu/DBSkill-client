'use client';

import { motion } from 'framer-motion';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

import {
  Info,
  IdentificationCard,
  Fingerprint,
  CheckCircle,
  ShieldCheck,
} from '@phosphor-icons/react';

const steps = [
  { id: 1, title: 'Instructions', icon: Info },
  { id: 2, title: 'Aadhaar', icon: IdentificationCard },
  { id: 3, title: 'Biometrics', icon: Fingerprint },
];

export default function EnrollmentLayout({
  step,
  children,
}: {
  step: number;
  children: React.ReactNode;
}) {
  const progress = (step / steps.length) * 100;

  return (
    <div className="max-w-5xl mx-auto">
      <Card className="shadow-sm border-border/60">
        {/* HEADER */}

        <CardHeader className="pb-6 space-y-6">
          {/* Title Row */}

          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl font-semibold tracking-tight">
                DBSkill Enrollment
              </CardTitle>

              <CardDescription>
                Complete the secure registration process
              </CardDescription>
            </div>

            <Badge
              variant="secondary"
              className="flex items-center gap-1.5 px-3 py-1"
            >
              <ShieldCheck size={14} weight="fill" />
              Secure
            </Badge>
          </div>

          {/* Progress Bar */}

          {/* <div className="space-y-3">

            <Progress
              value={progress}
              className="h-2 transition-all duration-500"
            />

            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Step {step} of {steps.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>

          </div> */}

          {/* <Separator /> */}

          {/* Stepper */}

          <div className="relative">
            {/* Connector Line */}

            <div className="absolute top-4 left-0 right-0 h-[2px] bg-muted">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{
                  width: `${((step - 1) / (steps.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.4 }}
              />
            </div>

            {/* Steps */}

            <div className="relative flex justify-between">
              {steps.map((s, index) => {
                const Icon = s.icon;
                const isActive = step === s.id;
                const isComplete = step > s.id;

                return (
                  <div
                    key={s.id}
                    className="flex flex-col items-center gap-2 z-10"
                  >
                    {/* Circle */}

                    <motion.div
                      initial={false}
                      animate={{
                        scale: isActive ? 1.1 : 1,
                      }}
                      className={`
                      w-9 h-9 rounded-full flex items-center justify-center border
                      transition-all duration-300
                      shadow-sm
                      ${
                        isComplete
                          ? 'bg-primary text-primary-foreground border-primary'
                          : isActive
                            ? 'border-primary text-primary bg-background'
                            : 'border-muted text-muted-foreground bg-background'
                      }
                      `}
                    >
                      {isComplete ? (
                        <CheckCircle size={18} weight="fill" />
                      ) : (
                        <Icon
                          size={18}
                          weight={isActive ? 'fill' : 'regular'}
                        />
                      )}
                    </motion.div>

                    {/* Label */}

                    <span
                      className={`
                      text-xs font-medium transition-colors
                      ${
                        isActive || isComplete
                          ? 'text-foreground'
                          : 'text-muted-foreground'
                      }
                      `}
                    >
                      {s.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </CardHeader>

        {/* CONTENT */}

        <CardContent
          className="
          min-h-[520px]
          flex flex-col justify-between
          pt-2
          "
        >
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="h-full flex flex-col"
          >
            {children}
          </motion.div>
        </CardContent>
      </Card>
    </div>
  );
}
