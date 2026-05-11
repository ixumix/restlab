"use client";

import { Label } from "@/components/ui/label";

// Small wrapper used by every property form to keep field label/input
// spacing consistent without repeating wrapper classes everywhere.
export function FieldGroup({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
