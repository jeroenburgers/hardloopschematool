"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  BarChart3,
  Calendar,
  CreditCard,
  Goal,
  Heart,
  TrendingUp,
  User,
  type LucideIcon,
} from "lucide-react"
import { useAnalytics } from "@/hooks/use-analytics"
import type { SchedulePreset } from "../domain/presets"
import { getVisibleSteps, isStepValid, STEP_IDS, type StepId } from "../domain/steps"
import { useToolLabels } from "../hooks/use-tool-labels"
import { PreviewDialog } from "./preview-dialog"
import { ProgressTracker } from "./progress-tracker"
import { ScheduleFormProvider, useScheduleFormContext } from "./schedule-form-context"
import { CheckoutStep } from "./steps/checkout-step"
import { GoalStep } from "./steps/goal-step"
import { HealthStep } from "./steps/health-step"
import { LevelStep } from "./steps/level-step"
import { PerformanceStep } from "./steps/performance-step"
import { PlanningStep } from "./steps/planning-step"
import { ProfileStep } from "./steps/profile-step"
import { ToolNavigation } from "./tool-navigation"

const STEP_ICONS: Record<StepId, LucideIcon> = {
  goal: Goal,
  level: BarChart3,
  profile: User,
  health: Heart,
  performance: TrendingUp,
  planning: Calendar,
  checkout: CreditCard,
}

function renderStep(step: StepId, shouldShowErrors: boolean): ReactNode {
  switch (step) {
    case "goal":
      return <GoalStep shouldShowErrors={shouldShowErrors} />
    case "level":
      return <LevelStep shouldShowErrors={shouldShowErrors} />
    case "profile":
      return <ProfileStep shouldShowErrors={shouldShowErrors} />
    case "health":
      return <HealthStep />
    case "performance":
      return <PerformanceStep shouldShowErrors={shouldShowErrors} />
    case "planning":
      return <PlanningStep shouldShowErrors={shouldShowErrors} />
    case "checkout":
      return <CheckoutStep shouldShowErrors={shouldShowErrors} />
  }
}

function ScheduleToolContent() {
  const { labels } = useToolLabels()
  const { form, personalInfo } = useScheduleFormContext()
  const { trackStep, trackModalOpened, trackModalClosed, trackCompleted } = useAnalytics()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [shouldShowErrors, setShouldShowErrors] = useState(false)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const trackedStepsRef = useRef(new Set<StepId>())

  const visibleSteps = getVisibleSteps(form)
  const currentStep = visibleSteps[currentIndex]
  const isLastStep = currentIndex === visibleSteps.length - 1
  const getStepName = (step: StepId) => labels.steps[STEP_IDS.indexOf(step)]

  useEffect(() => {
    if (trackedStepsRef.current.has(currentStep)) return
    trackedStepsRef.current.add(currentStep)
    trackStep(STEP_IDS.indexOf(currentStep) + 1, currentStep)
    if (currentStep === "checkout") trackCompleted()
  }, [currentStep, trackStep, trackCompleted])

  const goToIndex = (index: number) => {
    setShouldShowErrors(false)
    setCurrentIndex(index)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleNext = () => {
    if (!isStepValid(currentStep, form, personalInfo)) {
      setShouldShowErrors(true)
      return
    }
    goToIndex(currentIndex + 1)
  }

  const handleGenerate = () => {
    if (!isStepValid(currentStep, form, personalInfo)) {
      setShouldShowErrors(true)
      return
    }
    setIsPreviewOpen(true)
    trackModalOpened()
  }

  return (
    <div className="w-full">
      <ProgressTracker
        steps={visibleSteps.map((step) => ({ name: getStepName(step), icon: STEP_ICONS[step] }))}
        currentIndex={currentIndex}
        celebrationText={labels.celebration[STEP_IDS.indexOf(currentStep)]}
      />

      <div className="relative min-h-[400px]">
        <div className="space-y-6">{renderStep(currentStep, shouldShowErrors)}</div>

        <PreviewDialog
          isOpen={isPreviewOpen}
          onClose={(method) => {
            setIsPreviewOpen(false)
            trackModalClosed(method)
          }}
        />

        <ToolNavigation
          isFirstStep={currentIndex === 0}
          isLastStep={isLastStep}
          nextStepName={isLastStep ? undefined : getStepName(visibleSteps[currentIndex + 1])}
          isLoading={false}
          onBack={() => goToIndex(currentIndex - 1)}
          onNext={handleNext}
          onGenerate={handleGenerate}
        />
      </div>
    </div>
  )
}

interface ScheduleToolProps {
  initialPreset?: SchedulePreset
}

export function ScheduleTool({ initialPreset }: ScheduleToolProps) {
  const { trackStarted } = useAnalytics()

  useEffect(() => {
    trackStarted(initialPreset?.goal)
  }, [initialPreset?.goal, trackStarted])

  return (
    <ScheduleFormProvider initialPreset={initialPreset}>
      <ScheduleToolContent />
    </ScheduleFormProvider>
  )
}
