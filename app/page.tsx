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
  const selectedModuleProgress = moduleProgress[activeModuleIndex];
  const selectedModulePercent = Math.round(
    (selectedModuleProgress.completedCount / selectedModuleProgress.totalCount) * 100,
  );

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
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/40">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8">
        <Card className="overflow-hidden border-2">
          <CardHeader className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Story Journey</p>
                <CardTitle className="mt-1 text-2xl md:text-3xl">AI Agent Story - Modulbasert steg for steg</CardTitle>
                <CardDescription className="mt-2 max-w-3xl text-sm md:text-base">
                  Basert på historien fra Greg Isenberg sin artikkel. Du må fullføre hvert mikro-steg i rekkefølge før
                  neste scene åpnes.
                </CardDescription>
              </div>
              <Button variant="outline" onClick={resetProgress}>
                Nullstill progresjon
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border bg-card/70 p-3">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Mikro-steg</p>
                <p className="mt-1 text-xl font-semibold">
                  {completedSteps}/{totalSteps}
                </p>
              </div>
              <div className="rounded-xl border bg-card/70 p-3">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Moduler ferdig</p>
                <p className="mt-1 text-xl font-semibold">
                  {completedModules}/{storyModules.length}
                </p>
              </div>
              <div className="rounded-xl border bg-card/70 p-3">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Total progresjon</p>
                <p className="mt-1 text-xl font-semibold">{progressPercent}%</p>
              </div>
              <div className="rounded-xl border bg-card/70 p-3">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Aktiv modul</p>
                <p className="mt-1 text-sm font-semibold">{selectedModule.title}</p>
              </div>
            </div>

            <Progress value={progressPercent} aria-label="Total progresjon" />

            {nextStep ? (
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Neste steg:</span> {nextStep.moduleTitle} -{" "}
                {nextStep.step.title}
              </p>
            ) : (
              <p className="text-sm font-medium text-foreground">Du har fullført hele reisen! Bra jobbet.</p>
            )}
          </CardHeader>
        </Card>

        <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Historielinje: Moduler</CardTitle>
              <CardDescription>Hver modul låses opp når forrige modul er fullført.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {storyModules.map((module, moduleIndex) => {
                const progress = moduleProgress[moduleIndex];
                const unlocked = isModuleUnlocked(moduleIndex);
                const selected = module.id === selectedModule.id;
                const isLast = moduleIndex === storyModules.length - 1;

                return (
                  <div key={module.id} className="relative pl-10">
                    {!isLast && <div className="absolute left-[18px] top-8 h-[calc(100%+10px)] w-px bg-border" />}
                    <span
                      className={cn(
                        "absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold",
                        progress.isComplete && "border-primary bg-primary text-primary-foreground",
                        !progress.isComplete && unlocked && "border-primary/60 bg-accent",
                        !unlocked && "border-muted-foreground/30 text-muted-foreground",
                      )}
                    >
                      {moduleIndex + 1}
                    </span>
                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => setSelectedModuleId(module.id)}
                      className={cn(
                        "w-full rounded-xl border p-3 text-left transition",
                        selected && "border-primary bg-accent shadow-sm",
                        !selected && unlocked && "hover:bg-accent/60",
                        !unlocked && "cursor-not-allowed opacity-55",
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium leading-snug">{module.title}</p>
                        <Badge variant={progress.isComplete ? "default" : "secondary"}>
                          {progress.completedCount}/{progress.totalCount}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {unlocked ? "Åpen scene" : "Låst til forrige modul er fullført"}
                      </p>
                    </button>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="space-y-3 border-b bg-muted/30">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Kapittel {activeModuleIndex + 1}</Badge>
                <Badge>{selectedModulePercent}% i denne modulen</Badge>
              </div>
              <CardTitle>{selectedModule.title}</CardTitle>
              <CardDescription>{selectedModule.summary}</CardDescription>
              <div className="rounded-xl border bg-background/80 p-3 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Hva denne delen betyr i praksis</p>
                <p className="mt-1">{selectedModule.moduleGuide}</p>
              </div>
              <p className="text-xs text-muted-foreground">Historiedel: {selectedModule.sourceAnchor}</p>
              <Progress value={selectedModulePercent} aria-label="Modulprogresjon" />
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              {selectedModule.steps.map((step, stepIndex) => {
                const checked = completedStepSet.has(step.id);
                const unlocked = isStepUnlocked(activeModuleIndex, stepIndex);
                const isLast = stepIndex === selectedModule.steps.length - 1;

                return (
                  <div key={step.id} className="relative pl-11">
                    {!isLast && <div className="absolute left-[18px] top-8 h-[calc(100%+20px)] w-px bg-border" />}
                    <span
                      className={cn(
                        "absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold",
                        checked && "border-primary bg-primary text-primary-foreground",
                        !checked && unlocked && "border-primary/50 bg-accent",
                        !unlocked && "border-muted-foreground/30 text-muted-foreground",
                      )}
                    >
                      {stepIndex + 1}
                    </span>

                    <div
                      className={cn(
                        "rounded-2xl border bg-card p-4 shadow-sm transition",
                        checked && "border-primary/45 bg-primary/5",
                        unlocked && !checked && "border-primary/30",
                        !unlocked && "opacity-70",
                      )}
                    >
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
                              {step.title}
                            </label>
                            <Badge variant={checked ? "default" : unlocked ? "secondary" : "outline"}>
                              {checked ? "Fullført" : unlocked ? "Klar" : "Låst"}
                            </Badge>
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground">{step.details}</p>
                          {step.why ? (
                            <div className="mt-3 rounded-lg border border-dashed p-3">
                              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                Hvorfor dette steget?
                              </p>
                              <p className="mt-1 text-sm">{step.why}</p>
                            </div>
                          ) : null}
                          {step.example ? (
                            <div className="mt-3 rounded-lg border bg-muted/35 p-3">
                              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                Eksempel
                              </p>
                              <pre className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-foreground">
                                {step.example}
                              </pre>
                            </div>
                          ) : null}
                          <Separator className="my-3" />
                          <p className="text-xs">
                            <span className="font-medium">Check-mark kriterium:</span> {step.checkpoint}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
