"use client"

import { useState } from "react"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

import {
  User,
  IdentificationCard,
  Fingerprint,
  CheckCircle,
  Info,
  ShieldCheck,
  CircleNotch
} from "@phosphor-icons/react"


const steps = [
  {
    id: 1,
    title: "Instructions",
    icon: Info,
  },
  {
    id: 2,
    title: "Aadhaar Verification",
    icon: IdentificationCard,
  },
  {
    id: 3,
    title: "Biometrics",
    icon: Fingerprint,
  },
]


export default function EnrollmentCard() {

  const [step, setStep] = useState(1)
  const [isInitializing, setIsInitializing] = useState(false)

  const progress = (step / steps.length) * 100


  const handleStartEnrollment = async () => {

    setIsInitializing(true)

    // simulate backend initialization
    await new Promise(resolve => setTimeout(resolve, 1000))

    setIsInitializing(false)
    setStep(2)
  }


  return (

    <div className="max-w-3xl mx-auto">

      <Card className="shadow-sm border">

        {/* HEADER */}

        <CardHeader className="space-y-4">

          {/* top row */}

          <div className="flex items-center justify-between">

            <div>

              <CardTitle className="text-xl">
                DBSkill Enrollment
              </CardTitle>

              <CardDescription>
                Skill Development Program Registration
              </CardDescription>

            </div>


            <Badge variant="secondary" className="flex items-center gap-1">

              <ShieldCheck size={14} />
              Secure Session

            </Badge>

          </div>


          {/* progress */}

          <Progress value={progress} />


          {/* stepper */}

          <div className="flex items-center justify-between mt-2">

            {steps.map((s) => {

              const Icon = s.icon

              const isActive = step === s.id
              const isComplete = step > s.id

              return (

                <div key={s.id} className="flex flex-col items-center flex-1">

                  <div
                    className={`
                    w-9 h-9 rounded-full flex items-center justify-center border
                    ${isComplete
                        ? "bg-primary text-primary-foreground border-primary"
                        : isActive
                        ? "border-primary text-primary"
                        : "border-muted text-muted-foreground"
                    }
                    `}
                  >

                    {isComplete
                      ? <CheckCircle size={18}/>
                      : <Icon size={18}/>
                    }

                  </div>

                  <span className="text-xs mt-1 text-muted-foreground">
                    {s.title}
                  </span>

                </div>
              )
            })}

          </div>

        </CardHeader>


        {/* BODY */}

        <CardContent className="min-h-[520px] flex flex-col justify-between">

          {/* CONTENT AREA */}

          <div>

            {/* STEP 1 */}

            {step === 1 && (

              <div className="space-y-6">

                <div className="border rounded-lg p-5 bg-muted/40">

                  <div className="flex gap-3">

                    <Info size={20} className="text-primary mt-1"/>

                    <div className="space-y-2 text-sm">

                      <p className="font-medium">
                        Please read the following instructions carefully before starting enrollment:
                      </p>

                      <ul className="list-disc ml-5 space-y-1 text-muted-foreground">

                        <li>
                          Ensure Aadhaar number and registered mobile are available
                        </li>

                        <li>
                          OTP verification will be required for identity confirmation
                        </li>

                        <li>
                          Biometric capture will be performed in later steps
                        </li>

                        <li>
                          Do not refresh or close the browser during enrollment
                        </li>

                        <li>
                          This session is secure and encrypted
                        </li>

                      </ul>

                    </div>

                  </div>

                </div>

              </div>

            )}


            {/* STEP 2 placeholder */}

            {step === 2 && (

              <div className="flex items-center justify-center h-[300px] text-muted-foreground">

                Aadhaar verification step will go here

              </div>

            )}


          </div>


          {/* FOOTER BUTTON */}

          <div className="pt-6">

            {step === 1 && (

              <Button
                className="w-full"
                onClick={handleStartEnrollment}
                disabled={isInitializing}
              >

                {isInitializing ? (

                  <>
                    <CircleNotch
                      size={18}
                      className="animate-spin mr-2"
                    />
                    Initializing Enrollment...
                  </>

                ) : (

                  "Start Enrollment"

                )}

              </Button>

            )}

          </div>

        </CardContent>

      </Card>

    </div>

  )
}