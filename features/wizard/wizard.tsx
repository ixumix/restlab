"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { SITE_TYPES } from "@/features/templates/site-types";
import { listTemplatesFor } from "@/features/templates/registry";

import { StepDetails } from "./step-details";
import { StepDone } from "./step-done";
import { initialWizardState, type WizardState } from "./steps";

type WizardProps = {
  rootDomain: string;
};

export function Wizard({ rootDomain }: WizardProps) {
  const [state, setState] = useState<WizardState>(initialWizardState);

  if (state.step === "type") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Шаг 1 из 4</CardTitle>
          <CardDescription>Выберите тип заведения</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SITE_TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  setState((s) => ({ ...s, type: t.id, step: "template", templateId: null }))
                }
                className="flex h-24 flex-col items-center justify-center gap-2 rounded-lg border text-center transition-colors hover:border-primary hover:bg-accent"
              >
                <span className="text-2xl" aria-hidden>
                  {t.emoji}
                </span>
                <span className="font-medium">{t.label}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (state.step === "template" && state.type) {
    const templates = listTemplatesFor(state.type);
    return (
      <Card>
        <CardHeader>
          <CardTitle>Шаг 2 из 4</CardTitle>
          <CardDescription>Выберите шаблон</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-3">
            {templates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() =>
                  setState((s) => ({ ...s, templateId: tpl.id, step: "details" }))
                }
                className="flex flex-col gap-2 rounded-lg border p-4 text-left transition-colors hover:border-primary hover:bg-accent"
              >
                <div
                  className="h-24 w-full rounded"
                  style={{
                    background: tpl.theme.colors.background,
                    borderBottom: `4px solid ${tpl.theme.colors.accent}`,
                  }}
                  aria-hidden
                />
                <div className="font-medium">{tpl.name}</div>
                <div className="text-xs text-muted-foreground">{tpl.description}</div>
              </button>
            ))}
          </div>

          <div className="mt-4">
            <Button variant="ghost" onClick={() => setState((s) => ({ ...s, step: "type" }))}>
              Назад
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (state.step === "details" && state.type && state.templateId) {
    return (
      <StepDetails
        type={state.type}
        templateId={state.templateId}
        rootDomain={rootDomain}
        onBack={() => setState((s) => ({ ...s, step: "template" }))}
        onCreated={(site) =>
          setState((s) => ({
            ...s,
            step: "done",
            createdSiteId: site.id,
            createdSiteSlug: site.slug,
            name: site.name,
          }))
        }
      />
    );
  }

  if (state.step === "done" && state.createdSiteId && state.createdSiteSlug) {
    return (
      <StepDone
        siteId={state.createdSiteId}
        slug={state.createdSiteSlug}
        rootDomain={rootDomain}
      />
    );
  }

  return null;
}
