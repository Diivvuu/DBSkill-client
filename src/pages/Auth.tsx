import { useMemo, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import {
  ShieldCheck,
  IdentificationCard,
  Key,
  ArrowClockwise,
} from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { Input } from '@/components/ui/input';

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';

import { formatAadhaar, isValidAadhaar, onlyDigits } from '@/hooks/formatter';
import { setAuthSession } from '@/lib/auth';

type Step = 'aadhaar' | 'otp';

type LocationState = {
  from?: {
    pathname?: string;
  };
};

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [step, setStep] = useState<Step>('aadhaar');

  const [aadhaarDigits, setAadhaarDigits] = useState('');
  const aadhaarDisplay = useMemo(
    () => formatAadhaar(aadhaarDigits),
    [aadhaarDigits],
  );

  const [otp, setOtp] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);

  const [otpTimer, setOtpTimer] = useState(30);

  useEffect(() => {
    if (step !== 'otp') return;
    if (otpTimer === 0) return;

    const t = setTimeout(() => setOtpTimer((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [otpTimer, step]);

  function onAadhaarChange(v: string) {
    setError('');
    setAadhaarDigits(onlyDigits(v).slice(0, 12));
  }

  function handleAadhaarSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!agreed) {
      setError('Please accept the consent and terms to continue.');
      return;
    }

    if (!isValidAadhaar(aadhaarDigits)) {
      setError('Enter a valid Aadhaar number.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      setOtpTimer(30);
    }, 600);
  }

  function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (otp !== '0000') {
      setError('Invalid OTP. Use mock OTP 0000.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setAuthSession({
        email: 'user@dbskill.local',
        firstName: 'DBSkill',
        lastName: 'User',
      });
      navigate('/enroll', { replace: true });
    }, 600);
  }

  function handleResendOtp() {
    setOtp('');
    setOtpTimer(30);
  }

  function maskAadhaar(a: string) {
    if (a.length !== 12) return '';
    return `XXXX-XXXX-${a.slice(8)}`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.1fr_1fr]">
        {/* LEFT BRAND SECTION */}

        <div className="hidden lg:block">
          <div className="max-w-xl space-y-6">
            <div className="flex items-center gap-3">
              <ShieldCheck size={28} weight="duotone" />

              <span className="text-lg font-semibold tracking-tight">
                DBSkill Identity Platform
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-tight text-slate-900">
              Identity-verified enrollment for skill programs and institutional
              workflows
            </h1>

            <p className="text-base text-slate-600">
              DBSkill enables secure Aadhaar-based identity verification and
              enrollment, ensuring audit compliance, authenticity, and
              streamlined onboarding without passwords.
            </p>

            <div className="space-y-3 pt-4">
              <div className="flex items-start gap-3 text-sm text-slate-700">
                <IdentificationCard size={20} />
                Aadhaar OTP authentication ensures verified identity
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <Key size={20} />
                Secure enrollment sessions with resumable progress
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <ShieldCheck size={20} />
                Fully compliant with audit and verification standards
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT AUTH CARD */}

        <Card className="w-full max-w-md justify-self-center shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold">
              {step === 'aadhaar' ? 'Enter Aadhaar Number' : 'OTP Verification'}
            </CardTitle>

            <CardDescription>
              {step === 'aadhaar'
                ? 'We will send a one-time password to your Aadhaar-linked mobile number.'
                : `Enter the OTP sent to mobile linked with ${maskAadhaar(aadhaarDigits)}`}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {step === 'aadhaar' && (
              <form onSubmit={handleAadhaarSubmit} className="space-y-4">
                <Input
                  value={aadhaarDisplay}
                  onChange={(e) => onAadhaarChange(e.target.value)}
                  placeholder="1234-5678-9012"
                />

                <label className="flex items-start gap-3 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1"
                  />
                  I agree to DBSkill Terms of Service and consent to
                  Aadhaar-based identity verification.
                </label>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <Button className="w-full" disabled={loading}>
                  {loading ? 'Sending OTP...' : 'Continue'}
                </Button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={4}
                    value={otp}
                    onChange={(value) => {
                      setError('');
                      setOtp(value);
                    }}
                    disabled={loading}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot
                        index={0}
                        className="h-12 w-12 text-base font-semibold"
                      />

                      <InputOTPSlot
                        index={1}
                        className="h-12 w-12 text-base font-semibold"
                      />

                      <InputOTPSlot
                        index={2}
                        className="h-12 w-12 text-base font-semibold"
                      />

                      <InputOTPSlot
                        index={3}
                        className="h-12 w-12 text-base font-semibold"
                      />
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-600">
                  {otpTimer > 0 ? (
                    <span>Resend OTP in {otpTimer}s</span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="flex items-center gap-1 font-medium"
                    >
                      <ArrowClockwise size={16} />
                      Resend OTP
                    </button>
                  )}

                  <span className="text-xs text-slate-400">Mock OTP: 0000</span>
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <Button className="w-full" disabled={loading}>
                  {loading ? 'Verifying...' : 'Verify and Continue'}
                </Button>

                <Button
                  variant="secondary"
                  className="w-full"
                  type="button"
                  onClick={() => setStep('aadhaar')}
                >
                  Change Aadhaar
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
