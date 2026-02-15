"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"

import {
  User,
  IdentificationCard,
  MapPin,
  Phone,
  CalendarBlank,
  UploadSimple
} from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"

import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"

import { cn } from "@/lib/utils"


type Props = {
  onComplete: () => void
}


export default function StepAadhaar({ onComplete }: Props) {

  const [dob, setDob] = useState<Date | undefined>()

  const [loadingPincode, setLoadingPincode] = useState(false)

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    mobile: "",
    house: "",
    street: "",
    landmark: "",
    pincode: "",
    city: "",
    district: "",
    state: ""
  })


  /* -------------------------------- AGE CALCULATION -------------------------------- */

  useEffect(() => {

    if (!dob) return

    const today = new Date()

    let age = today.getFullYear() - dob.getFullYear()

    const m = today.getMonth() - dob.getMonth()

    if (m < 0 || (m === 0 && today.getDate() < dob.getDate()))
      age--

    setForm(prev => ({
      ...prev,
      age: age.toString()
    }))

  }, [dob])


  /* -------------------------------- PINCODE LOOKUP -------------------------------- */

  const fetchPincode = async (pincode: string) => {

    if (pincode.length !== 6) return

    setLoadingPincode(true)

    try {

      const res = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      )

      const data = await res.json()

      const post = data?.[0]?.PostOffice?.[0]

      if (post) {

        setForm(prev => ({
          ...prev,
          city: post.Block || post.Name,
          district: post.District,
          state: post.State
        }))

      }

    } catch {}

    setLoadingPincode(false)

  }


  /* -------------------------------- FILE UPLOAD -------------------------------- */

  function FileUpload({ label }: { label: string }) {

    return (

      <div className="space-y-2">

        <Label className="text-sm font-medium text-foreground">
          {label}
        </Label>

        <div
          className="
          group border border-dashed border-border rounded-xl
          px-6 py-8
          bg-muted/30
          hover:bg-muted/50
          hover:border-primary/40
          transition-all
          cursor-pointer
          flex flex-col items-center justify-center
          text-center
          "
        >

          <UploadSimple
            size={26}
            className="
            text-muted-foreground
            group-hover:text-primary
            transition-colors
            mb-2
            "
          />

          <p className="text-sm font-medium">
            Upload file
          </p>

          <p className="text-xs text-muted-foreground mt-1">
            PDF, PNG, JPG supported
          </p>

          <input type="file" className="hidden"/>

        </div>

      </div>

    )

  }


  /* -------------------------------- SECTION WRAPPER -------------------------------- */

  function Section({
    icon: Icon,
    title,
    badge,
    children
  }: any) {

    return (

      <Card
        className="
        border
        shadow-sm
        hover:shadow-md
        transition-all
        "
      >

        <CardContent className="p-7 space-y-2">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <div className="
                w-10 h-10
                flex items-center justify-center
                rounded-lg
                bg-primary/10
                text-primary
              ">
                <Icon size={20}/>
              </div>

              <div>

                <h3 className="font-semibold tracking-tight">
                  {title}
                </h3>

              </div>

            </div>

            {badge && (
              <Badge variant="secondary">
                {badge}
              </Badge>
            )}

          </div>

          <Separator/>

          {children}

        </CardContent>

      </Card>

    )

  }


  /* -------------------------------- UI -------------------------------- */

  return (

    <div className="space-y-6">


      {/* PERSONAL */}

      <Section
        icon={User}
        title="Personal Information"
        badge="Required"
      >

        <div className="grid grid-cols-2 gap-4">

          <Field
            label="First Name"
            value={form.firstName}
            onChange={v => setForm({...form, firstName: v})}
          />

          <Field
            label="Last Name"
            value={form.lastName}
            onChange={v => setForm({...form, lastName: v})}
          />

        </div>


        {/* DOB */}

        <div className="grid grid-cols-3 gap-4">

          <div className="space-y-2">

            <Label>Date of Birth</Label>

            <Popover>

              <PopoverTrigger asChild>

                <Button
                //   variant="outline"
                  className="
                  w-full justify-start text-left font-normal
                  hover:border-primary/40
                  "
                >

                  <CalendarBlank size={16} className="mr-2"/>

                  {dob
                    ? format(dob, "PPP")
                    : "Select date"
                  }

                </Button>

              </PopoverTrigger>

              <PopoverContent
                className="w-auto p-0"
                align="start"
              >

                <Calendar
                  mode="single"
                  selected={dob}
                  onSelect={setDob}
                  initialFocus
                />

              </PopoverContent>

            </Popover>

          </div>


          <Field label="Age" value={form.age} disabled />


          <div className="space-y-2">

            <Label>Gender</Label>

            <Select
              onValueChange={v =>
                setForm({...form, gender: v})
              }
            >

              <SelectTrigger>

                <SelectValue placeholder="Select gender"/>

              </SelectTrigger>

              <SelectContent>

                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>

              </SelectContent>

            </Select>

          </div>

        </div>


        {/* MOBILE */}

        <div className="space-y-2">

          <Label>Mobile Number</Label>

          <Input
            placeholder="+91 XXXXX XXXXX"
            value={form.mobile}
            onChange={e =>
              setForm({...form, mobile: e.target.value})
            }
          />

        </div>

      </Section>


      {/* ADDRESS */}

      <Section
        icon={MapPin}
        title="Address Information"
      >

        <Field
          label="House / Building"
          value={form.house}
          onChange={v => setForm({...form, house: v})}
        />

        <Field
          label="Street"
          value={form.street}
          onChange={v => setForm({...form, street: v})}
        />

        <Field
          label="Landmark"
          value={form.landmark}
          onChange={v => setForm({...form, landmark: v})}
        />


        <div className="grid grid-cols-2 gap-4">

          <Field
            label="Pincode"
            value={form.pincode}
            onChange={v => {
              setForm({...form, pincode: v})
              fetchPincode(v)
            }}
          />

          {loadingPincode
            ? <Skeleton className="h-10"/>
            : <Field label="City" value={form.city} disabled/>
          }

        </div>


        <div className="grid grid-cols-2 gap-4">

          <Field label="District" value={form.district} disabled/>

          <Field label="State" value={form.state} disabled/>

        </div>

      </Section>


      {/* DOCUMENTS */}

      <Section
        icon={IdentificationCard}
        title="Identity Documents"
      >

        <FileUpload label="Proof of Identity"/>

        <FileUpload label="Proof of Address"/>

      </Section>


      {/* FOOTER */}

      <Button
        size="lg"
        className="
        w-full
        h-12
        text-base
        font-semibold
        shadow-sm
        hover:shadow-md
        transition-all
        "
        onClick={onComplete}
      >

        Continue Enrollment

      </Button>


    </div>

  )

}


/* -------------------------------- FIELD COMPONENT -------------------------------- */

function Field({
  label,
  value,
  onChange,
  disabled
}: any) {

  return (

    <div className="space-y-2">

      <Label>{label}</Label>

      <Input
        value={value}
        disabled={disabled}
        onChange={e => onChange?.(e.target.value)}
        className="
        focus-visible:ring-primary
        focus-visible:ring-2
        transition-all
        "
      />

    </div>

  )

}