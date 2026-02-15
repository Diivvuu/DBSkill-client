'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

import { clearAuth } from '@/lib/auth';
import EnrollmentLayout from '@/components/layout/enrollment-layout';
import StepInstructions from '@/components/_steps/step1';
import StepAadhaar from '@/components/_steps/step2';
import StepBiometric from '@/components/_steps/step3';
import StepComplete from '@/components/_steps/step4';

export default function EnrollmentFlow() {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const stepParam = Number(searchParams.get('step')) || 1;

  const [step, setStep] = useState(stepParam);

  // Sync state → URL
  useEffect(() => {
    setSearchParams({ step: String(step) });
  }, [step, setSearchParams]);

  function nextStep() {
    setStep((prev) => prev + 1);
  }

  function finishEnrollment() {
    setStep(4);
  }

  return (
    <EnrollmentLayout step={Math.min(step, 3)}>
      {step === 1 && <StepInstructions loading={false} onStart={nextStep} />}

      {step === 2 && <StepAadhaar onComplete={nextStep} />}

      {step === 3 && <StepBiometric onComplete={finishEnrollment} />}

      {step === 4 && (
        <StepComplete
          onFinish={() => {
            clearAuth();
            navigate('/auth');
          }}
        />
      )}
    </EnrollmentLayout>
  );
}
