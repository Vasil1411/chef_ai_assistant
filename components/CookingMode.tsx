"use client";

import React, { useState } from "react";
import { RecipeStep } from "@/lib/validations/recipe";
import { MobileScreenShell } from "@/components/ui/MobileScreenShell";
import { StepProgressHeader } from "@/components/cooking-mode/StepProgressHeader";
import { StepInstructionCard } from "@/components/cooking-mode/StepInstructionCard";
import { StepTimerCard } from "@/components/cooking-mode/StepTimerCard";
import { DonenessCueCard } from "@/components/cooking-mode/DonenessCueCard";
import { StepNavigationFooter } from "@/components/cooking-mode/StepNavigationFooter";

interface CookingModeProps {
  steps: RecipeStep[];
  onClose: () => void;
}

export function CookingMode({ steps, onClose }: CookingModeProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const currentStep = steps[currentIdx];

  if (!currentStep) return null;

  const isLastStep = currentIdx === steps.length - 1;

  return (
    <MobileScreenShell
      contentGap="gap-8"
      footer={
        <StepNavigationFooter
          canGoBack={currentIdx > 0}
          isLastStep={isLastStep}
          onPrev={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
          onNext={() =>
            setCurrentIdx((prev) => Math.min(steps.length - 1, prev + 1))
          }
          onFinish={onClose}
        />
      }
    >
      <StepProgressHeader
        currentStepIndex={currentIdx}
        totalSteps={steps.length}
        onClose={onClose}
      />

      <StepInstructionCard
        hasTimer={currentStep.durationSeconds > 0}
        instruction={currentStep.instruction}
      />

      {currentStep.durationSeconds > 0 && (
        <StepTimerCard
          key={currentIdx}
          durationSeconds={currentStep.durationSeconds}
        />
      )}

      <DonenessCueCard cue={currentStep.donenessCue} />
    </MobileScreenShell>
  );
}