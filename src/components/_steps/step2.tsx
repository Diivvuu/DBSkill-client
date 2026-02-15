'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { format } from 'date-fns';
import { z } from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  User,
  IdentificationCard,
  MapPin,
  CalendarBlank,
  UploadSimple,
  File as FileIcon,
} from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';

import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  dob: z.date({ required_error: 'Date of birth is required' }),
  gender: z.enum(['male', 'female', 'other'], {
    required_error: 'Gender is required',
  }),
  mobile: z
    .string()
    .min(1, 'Mobile number is required')
    .refine(
      (value) => {
        const digits = value.replace(/\D/g, '');
        if (digits.length === 10) return true;
        if (digits.length === 12 && digits.startsWith('91')) return true;
        return false;
      },
      { message: 'Enter a valid 10-digit mobile number' },
    ),
  house: z.string().min(1, 'House / Building is required'),
  street: z.string().min(1, 'Street is required'),
  landmark: z.string().optional(),
  pincode: z
    .string()
    .min(1, 'Pincode is required')
    .regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
  city: z.string().min(1, 'City is required'),
  district: z.string().min(1, 'District is required'),
  state: z.string().min(1, 'State is required'),
  identityProof: z.instanceof(File, {
    message: 'Proof of identity is required',
  }),
  addressProof: z.instanceof(File, {
    message: 'Proof of address is required',
  }),
});

type FormValues = z.infer<typeof formSchema>;

type Props = {
  onComplete: () => void;
};

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;

  return <p className="text-sm text-destructive">{message}</p>;
}

/* -------------------------------- FILE UPLOAD COMPONENT (MOVED OUTSIDE) -------------------------------- */

function FileUpload({
  label,
  file,
  error,
  onFileSelect,
}: {
  label: string;
  file?: File | null;
  error?: string;
  onFileSelect?: (file: File) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    if (!file.type.startsWith('image/')) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const handleClick = () => inputRef.current?.click();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    onFileSelect?.(selected);
  };

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>

      <div
        onClick={handleClick}
        className={`
        group border border-dashed rounded-xl
        px-6 py-6
        bg-muted/30
        hover:bg-muted/50
        hover:border-primary/40
        transition-all
        cursor-pointer
        flex flex-col items-center justify-center gap-3
        ${error ? 'border-destructive/60' : 'border-border'}
      `}
      >
        {previewUrl ? (
          <div className="flex flex-col items-center gap-3">
            <img
              src={previewUrl}
              alt="Uploaded preview"
              className="h-24 w-24 rounded-lg object-cover border"
            />
            <p className="text-sm font-medium text-primary">{file?.name}</p>
          </div>
        ) : file ? (
          <>
            <FileIcon size={22} className="text-primary" />
            <p className="text-sm font-medium text-primary">{file.name}</p>
          </>
        ) : (
          <>
            <UploadSimple
              size={26}
              className="text-muted-foreground group-hover:text-primary transition-colors"
            />

            <p className="text-sm font-medium">Upload file</p>

            <p className="text-xs text-muted-foreground">
              PDF, PNG, JPG supported
            </p>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept="image/*,application/pdf"
        onChange={handleChange}
      />

      <ErrorText message={error} />
    </div>
  );
}

/* -------------------------------- SECTION COMPONENT (MOVED OUTSIDE) -------------------------------- */

function Section({ icon: Icon, title, badge, children }: any) {
  return (
    <Card className="border shadow-sm hover:shadow-md transition-all">
      <CardContent className="p-7 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon size={20} />
            </div>

            <h3 className="font-semibold tracking-tight">{title}</h3>
          </div>

          {badge && <Badge variant="secondary">{badge}</Badge>}
        </div>

        <Separator />

        {children}
      </CardContent>
    </Card>
  );
}

/* -------------------------------- MAIN COMPONENT -------------------------------- */

export default function StepAadhaar({ onComplete }: Props) {
  const [loadingPincode, setLoadingPincode] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      dob: undefined,
      gender: undefined,
      mobile: '',
      house: '',
      street: '',
      landmark: '',
      pincode: '',
      city: '',
      district: '',
      state: '',
      identityProof: undefined,
      addressProof: undefined,
    },
  });

  const dob = watch('dob');
  const pincode = watch('pincode');
  const identityProof = watch('identityProof');
  const addressProof = watch('addressProof');

  const age = useMemo(() => {
    if (!dob) return '';

    const today = new Date();
    let years = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      years--;
    }

    return years.toString();
  }, [dob]);

  /* PINCODE LOOKUP */

  useEffect(() => {
    if (!pincode || !/^\d{6}$/.test(pincode)) return;

    const fetchPincode = async () => {
      setLoadingPincode(true);

      try {
        const res = await fetch(
          `https://api.postalpincode.in/pincode/${pincode}`,
        );

        const data = await res.json();
        const post = data?.[0]?.PostOffice?.[0];

        if (post) {
          setValue('city', post.Block || post.Name, { shouldValidate: true });
          setValue('district', post.District, { shouldValidate: true });
          setValue('state', post.State, { shouldValidate: true });
          clearErrors(['city', 'district', 'state']);
        } else {
          setValue('city', '', { shouldValidate: true });
          setValue('district', '', { shouldValidate: true });
          setValue('state', '', { shouldValidate: true });
          setError('pincode', {
            type: 'validate',
            message: 'No location found for this pincode',
          });
        }
      } catch {
        setError('pincode', {
          type: 'validate',
          message: 'Failed to fetch location. Try again.',
        });
      }

      setLoadingPincode(false);
    };

    fetchPincode();
  }, [pincode, setValue, setError, clearErrors]);

  const onSubmit = () => {
    onComplete();
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <Section icon={User} title="Personal Information" badge="Required">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">First Name</Label>
            <Input
              placeholder="Enter first name"
              {...register('firstName')}
              className="h-11 focus-visible:ring-2 focus-visible:ring-primary transition-all"
            />
            <ErrorText message={errors.firstName?.message} />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Last Name</Label>
            <Input
              placeholder="Enter last name"
              {...register('lastName')}
              className="h-11 focus-visible:ring-2 focus-visible:ring-primary transition-all"
            />
            <ErrorText message={errors.lastName?.message} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Date of Birth</Label>

            <Controller
              name="dob"
              control={control}
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      className={`w-full justify-start text-left font-normal hover:border-primary/40 ${
                        errors.dob ? 'border-destructive/60' : ''
                      }`}
                    >
                      <CalendarBlank size={16} className="mr-2" />
                      {field.value ? format(field.value, 'PPP') : 'Select date'}
                    </Button>
                  </PopoverTrigger>

                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      initialFocus
                      captionLayout="dropdown"
                      fromYear={1950}
                      toYear={new Date().getFullYear()}
                      disabled={(date) => date > new Date()}
                    />
                  </PopoverContent>
                </Popover>
              )}
            />
            <ErrorText message={errors.dob?.message} />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Age</Label>
            <Input value={age} disabled />
          </div>

          <div className="space-y-2">
            <Label>Gender</Label>

            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    className={errors.gender ? 'border-destructive/60' : ''}
                  >
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            <ErrorText message={errors.gender?.message} />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Mobile Number</Label>

          <Input
            placeholder="+91 XXXXX XXXXX"
            {...register('mobile')}
            inputMode="numeric"
            className="h-11 focus-visible:ring-2 focus-visible:ring-primary transition-all"
          />
          <ErrorText message={errors.mobile?.message} />
        </div>
      </Section>

      <Section icon={MapPin} title="Address Information">
        <div className="space-y-2">
          <Label className="text-sm font-medium">House / Building</Label>
          <Input
            placeholder="House / Building"
            {...register('house')}
            className="h-11 focus-visible:ring-2 focus-visible:ring-primary transition-all"
          />
          <ErrorText message={errors.house?.message} />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Street</Label>
          <Input
            placeholder="Street"
            {...register('street')}
            className="h-11 focus-visible:ring-2 focus-visible:ring-primary transition-all"
          />
          <ErrorText message={errors.street?.message} />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Landmark</Label>
          <Input
            placeholder="Landmark (optional)"
            {...register('landmark')}
            className="h-11 focus-visible:ring-2 focus-visible:ring-primary transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Pincode</Label>
            <Input
              placeholder="6-digit pincode"
              inputMode="numeric"
              {...register('pincode')}
              className="h-11 focus-visible:ring-2 focus-visible:ring-primary transition-all"
            />
            <ErrorText message={errors.pincode?.message} />
          </div>

          {loadingPincode ? (
            <Skeleton className="h-11" />
          ) : (
            <div className="space-y-2">
              <Label className="text-sm font-medium">City</Label>
              <Input value={watch('city')} disabled />
              <ErrorText message={errors.city?.message} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">District</Label>
            <Input value={watch('district')} disabled />
            <ErrorText message={errors.district?.message} />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium">State</Label>
            <Input value={watch('state')} disabled />
            <ErrorText message={errors.state?.message} />
          </div>
        </div>
      </Section>

      <Section icon={IdentificationCard} title="Identity Documents">
        <Controller
          name="identityProof"
          control={control}
          render={({ field }) => (
            <FileUpload
              label="Proof of Identity"
              file={field.value}
              error={errors.identityProof?.message}
              onFileSelect={field.onChange}
            />
          )}
        />

        <Controller
          name="addressProof"
          control={control}
          render={({ field }) => (
            <FileUpload
              label="Proof of Address"
              file={field.value}
              error={errors.addressProof?.message}
              onFileSelect={field.onChange}
            />
          )}
        />
      </Section>

      <Button
        size="lg"
        type="submit"
        className="w-full h-12 text-base font-semibold shadow-sm hover:shadow-md transition-all"
      >
        Continue Enrollment
      </Button>
    </form>
  );
}
