'use client';

import { useEffect, useRef, useState } from 'react';

import {
  Camera,
  ShieldCheck,
  CheckCircle,
  WarningCircle,
  CircleNotch,
  ArrowClockwise,
} from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';

type Status =
  | 'checking-permission'
  | 'permission-denied'
  | 'ready'
  | 'capturing'
  | 'processing'
  | 'success'
  | 'error';

export default function StepBiometric({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [status, setStatus] = useState<Status>('checking-permission');

  const [stream, setStream] = useState<MediaStream | null>(null);

  const [imageCaptured, setImageCaptured] = useState<string | null>(null);

  useEffect(() => {
    requestCameraPermission();

    return () => {
      stopCamera();
    };
  }, []);

  async function requestCameraPermission() {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
      });

      setStream(mediaStream);

      if (videoRef.current) videoRef.current.srcObject = mediaStream;

      setStatus('ready');
    } catch {
      setStatus('permission-denied');
    }
  }

  function stopCamera() {
    stream?.getTracks().forEach((track) => track.stop());
  }

  function capturePhoto() {
    if (!videoRef.current || !canvasRef.current) return;

    setStatus('capturing');

    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL('image/jpeg', 0.9);

    setImageCaptured(imageData);

    setStatus('processing');

    // simulate verification
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  }

  function retry() {
    setImageCaptured(null);
    setStatus('ready');
  }

  const canContinue = status === 'success';

  return (
    <div className="flex flex-col justify-between h-full space-y-6">
      {/* HEADER */}

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-3 items-center">
              <div
                className="
                w-10 h-10 rounded-lg
                flex items-center justify-center
                bg-primary/10 text-primary
              "
              >
                <Camera size={20} />
              </div>

              <div>
                <h3 className="font-semibold">Biometric Verification</h3>

                <p className="text-sm text-muted-foreground">
                  Capture your face for secure identity verification
                </p>
              </div>
            </div>

            <Badge variant="secondary">
              <ShieldCheck size={14} className="mr-1" />
              Secure
            </Badge>
          </div>

          <Separator />

          <p className="text-sm text-muted-foreground">
            Your biometric data is encrypted and securely verified. This
            prevents duplicate or fraudulent enrollments.
          </p>
        </CardContent>
      </Card>

      {/* CAMERA AREA */}

      <Card className="flex-1">
        <CardContent className="p-6 flex flex-col items-center justify-center space-y-5">
          {/* CAMERA VIEW */}

          <div
            className="
            relative
            w-[340px]
            h-[260px]
            rounded-xl
            border
            overflow-hidden
            bg-black
            flex items-center justify-center
          "
          >
            {/* VIDEO */}

            {status !== 'permission-denied' && !imageCaptured && (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            )}

            {/* CAPTURED IMAGE */}

            {imageCaptured && (
              <img src={imageCaptured} className="w-full h-full object-cover" />
            )}

            {/* OVERLAY */}

            {status === 'processing' && (
              <div
                className="
                absolute inset-0
                bg-black/60
                flex items-center justify-center
              "
              >
                <CircleNotch size={40} className="animate-spin text-white" />
              </div>
            )}

            {status === 'success' && (
              <div
                className="
                absolute inset-0
                bg-black/50
                flex items-center justify-center
              "
              >
                <CheckCircle size={60} className="text-green-400" />
              </div>
            )}
          </div>

          {/* STATUS */}

          <Status status={status} />

          {/* ACTION BUTTONS */}

          {status === 'ready' && (
            <Button size="lg" onClick={capturePhoto} className="w-[240px]">
              Capture Photo
            </Button>
          )}

          {status === 'success' && (
            <Button variant="secondary" onClick={retry} className="w-[240px]">
              <ArrowClockwise className="mr-2" />
              Retake
            </Button>
          )}

          {status === 'permission-denied' && (
            <Alert variant="destructive">
              <WarningCircle size={16} />

              <AlertDescription>
                Camera permission denied. Please allow camera access and refresh
                the page.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* CONTINUE */}

      <Button
        size="lg"
        disabled={!canContinue}
        onClick={onComplete}
        className="w-full h-12"
      >
        Continue Enrollment
      </Button>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

function Status({ status }: { status: Status }) {
  const base = 'text-sm text-muted-foreground';

  if (status === 'checking-permission')
    return <p className={base}>Requesting camera permission...</p>;

  if (status === 'ready')
    return <p className={base}>Position your face in the frame</p>;

  if (status === 'capturing') return <p className={base}>Capturing image...</p>;

  if (status === 'processing')
    return <p className={base}>Verifying identity securely...</p>;

  if (status === 'success')
    return (
      <p className="text-sm text-green-600 font-medium">
        Verification successful
      </p>
    );

  if (status === 'permission-denied')
    return (
      <p className="text-sm text-destructive">Camera permission required</p>
    );

  return null;
}
