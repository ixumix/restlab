"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type StepDoneProps = {
  siteId: string;
  slug: string;
  rootDomain: string;
};

export function StepDone({ siteId, slug, rootDomain }: StepDoneProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Черновик создан</CardTitle>
        <CardDescription>
          {slug}.{rootDomain}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex gap-2">
        <Button asChild>
          <Link href={`/sites/${siteId}/editor`}>Открыть редактор</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard">В dashboard</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
