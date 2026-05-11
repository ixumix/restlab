import type { SiteType } from "@prisma/client";

export type WizardStep = "type" | "template" | "details" | "done";

export type WizardState = {
  step: WizardStep;
  type: SiteType | null;
  templateId: string | null;
  name: string;
  slug: string;
  createdSiteId: string | null;
  createdSiteSlug: string | null;
};

export const initialWizardState: WizardState = {
  step: "type",
  type: null,
  templateId: null,
  name: "",
  slug: "",
  createdSiteId: null,
  createdSiteSlug: null,
};
