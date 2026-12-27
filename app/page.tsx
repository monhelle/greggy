"use client";

import { useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { storyModules } from "@/lib/guide-data";

const STORAGE_KEY = "ai-story-step-journey-v1";
const allStepIds = storyModules.flatMap((module) => module.steps.map((step) => step.id));
const stepOrder = new Map(allStepIds.map((stepId, index) => [stepId, index]));

export default function Home() {
  const [completedStepIds, setCompletedStepIds] = useState<string[]>([]);
  const [selectedModuleId, setSelectedModuleId] = useState<string>(storyModules[0]?.id ?? "");
  const [hydrated, setHydrated] = useState(false);

  const completedStepSet = useMemo(() => new Set(completedStepIds), [completedStepIds]);

  const moduleProgress = useMemo(
    () =>
      storyModules.map((module) => {
        const completedCount = module.steps.filter((step) => completedStepSet.has(step.id)).length;
        return {
          moduleId: module.id,
          completedCount,
          totalCount: module.steps.length,
          isComplete: completedCount === module.steps.length,
        };
      }),
    [completedStepSet],
  );

  const isModuleUnlocked = (moduleIndex: number) =>
    moduleIndex === 0 || moduleProgress[moduleIndex - 1]?.isComplete;

  const firstLockedModuleIndex = storyModules.findIndex((_, index) => !isModuleUnlocked(index));
  const firstIncompleteUnlockedModuleIndex =
    firstLockedModuleIndex === -1 ? storyModules.length - 1 : Math.max(0, firstLockedModuleIndex - 1);

  useEffect(() => {
    let nextCompletedStepIds: string[] = [];
    let nextSelectedModuleId = storyModules[0]?.id ?? "";

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          completedStepIds?: string[];
          selectedModuleId?: string;
        };

        nextCompletedStepIds = (parsed.completedStepIds ?? []).filter((id) => stepOrder.has(id));
        const validSelectedModule = storyModules.some((module) => module.id === parsed.selectedModuleId)
          ? parsed.selectedModuleId
          : storyModules[0]?.id;

        nextSelectedModuleId = validSelectedModule ?? storyModules[0]?.id ?? "";
      }
    } catch {
      nextCompletedStepIds = [];
      nextSelectedModuleId = storyModules[0]?.id ?? "";
    }

    const frame = window.requestAnimationFrame(() => {
      setCompletedStepIds(nextCompletedStepIds);
      setSelectedModuleId(nextSelectedModuleId);
      setHydrated(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completedStepIds,
        selectedModuleId,
      }),
    );
  }, [completedStepIds, hydrated, selectedModuleId]);

  const selectedModuleIndex = Math.max(
    0,
    storyModules.findIndex((module) => module.id === selectedModuleId),
  );
  const activeModuleIndex = isModuleUnlocked(selectedModuleIndex)
    ? selectedModuleIndex
    : firstIncompleteUnlockedModuleIndex;
  const selectedModule = storyModules[activeModuleIndex] ?? storyModules[0];
  const totalSteps = allStepIds.length;
  const completedSteps = completedStepIds.length;
  const progressPercent = Math.round((completedSteps / totalSteps) * 100);
  const completedModules = moduleProgress.filter((module) => module.isComplete).length;

  const isStepUnlocked = (moduleIndex: number, stepIndex: number) => {
    if (!isModuleUnlocked(moduleIndex)) {
      return false;
    }

    if (stepIndex === 0) {
      return true;
    }

    const previousStepId = storyModules[moduleIndex].steps[stepIndex - 1].id;
    return completedStepSet.has(previousStepId);
  };

  const nextStep = storyModules
    .flatMap((module, moduleIndex) =>
      module.steps.map((step, stepIndex) => ({
        moduleTitle: module.title,
        step,
        unlocked: isStepUnlocked(moduleIndex, stepIndex),
      })),
    )
    .find((item) => item.unlocked && !completedStepSet.has(item.step.id));

  const toggleStep = (stepId: string, checked: boolean, moduleIndex: number, stepIndex: number) => {
    if (checked) {
      if (!isStepUnlocked(moduleIndex, stepIndex)) {
        return;
      }

      setCompletedStepIds((previous) => {
        if (previous.includes(stepId)) {
          return previous;
        }
        return [...previous, stepId];
      });
      return;
    }

    const cutOffIndex = stepOrder.get(stepId);
    if (cutOffIndex === undefined) {
      return;
    }

    setCompletedStepIds((previous) =>
      previous.filter((id) => {
        const index = stepOrder.get(id);
        return index !== undefined && index < cutOffIndex;
      }),
    );
  };

  const resetProgress = () => {
    if (!window.confirm("Vil du nullstille all progresjon?")) {
      return;
    }

    setCompletedStepIds([]);
    setSelectedModuleId(storyModules[0]?.id ?? "");
    localStorage.removeItem(STORAGE_KEY);
  };

  if (!hydrated) {
    return (
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-16">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Laster stegmoduler ...</CardTitle>
            <CardDescription>Henter lagret progresjon fra nettleseren din.</CardDescription>
          </CardHeader>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <Card className="border-2">
        <CardHeader className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="text-2xl md:text-3xl">
                AI Agent Story - Modulbasert steg for steg
              </CardTitle>
              <CardDescription className="mt-2 max-w-3xl text-sm md:text-base">
                Basert på historien fra Greg Isenberg sin artikkel. Du må fullføre hvert mikro-steg i rekkefølge før
                neste åpnes.
              </CardDescription>
            </div>
            <Button variant="outline" onClick={resetProgress}>
              Nullstill progresjon
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">
              {completedSteps}/{totalSteps} mikro-steg ferdig
            </Badge>
            <Badge variant="secondary">
              {completedModules}/{storyModules.length} moduler ferdig
            </Badge>
            <Badge>{progressPercent}% progresjon</Badge>
          </div>

          <Progress value={progressPercent} aria-label="Total progresjon" />

          {nextStep ? (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Neste steg:</span> {nextStep.moduleTitle} -{" "}
              {nextStep.step.title}
            </p>
          ) : (
            <p className="text-sm font-medium text-foreground">
              Du har fullført hele reisen! Bra jobbet.
            </p>
          )}
        </CardHeader>
      </Card>

      <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Moduler</CardTitle>
            <CardDescription>Velg modul. Låste moduler åpnes når forrige modul er ferdig.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {storyModules.map((module, moduleIndex) => {
              const progress = moduleProgress[moduleIndex];
              const unlocked = isModuleUnlocked(moduleIndex);
              const selected = module.id === selectedModule.id;

              return (
                <button
                  key={module.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => setSelectedModuleId(module.id)}
                  className={cn(
                    "w-full rounded-lg border p-3 text-left transition",
                    selected && "border-primary bg-accent",
                    !selected && unlocked && "hover:bg-accent/60",
                    !unlocked && "cursor-not-allowed opacity-50",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">{module.title}</p>
                    <Badge variant={progress.isComplete ? "default" : "secondary"}>
                      {progress.completedCount}/{progress.totalCount}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {unlocked ? "Tilgjengelig" : "Låst til forrige modul er fullført"}
                  </p>
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{selectedModule.title}</CardTitle>
            <CardDescription>{selectedModule.summary}</CardDescription>
            <p className="text-xs text-muted-foreground">Historiedel: {selectedModule.sourceAnchor}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedModule.steps.map((step, stepIndex) => {
              const checked = completedStepSet.has(step.id);
              const unlocked = isStepUnlocked(activeModuleIndex, stepIndex);

              return (
                <div key={step.id} className="rounded-xl border p-4">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id={step.id}
                      checked={checked}
                      disabled={!unlocked}
                      onCheckedChange={(value) =>
                        toggleStep(step.id, value === true, activeModuleIndex, stepIndex)
                      }
                      aria-label={`Marker ${step.title} som fullført`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <label htmlFor={step.id} className="cursor-pointer text-sm font-semibold">
                          {stepIndex + 1}. {step.title}
                        </label>
                        <Badge variant={checked ? "default" : unlocked ? "secondary" : "outline"}>
                          {checked ? "Fullført" : unlocked ? "Klar" : "Låst"}
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{step.details}</p>
                      <Separator className="my-3" />
                      <p className="text-xs">
                        <span className="font-medium">Check-mark kriterium:</span> {step.checkpoint}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
