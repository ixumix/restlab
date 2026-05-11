import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type SiteCardProps = {
  site: {
    id: string;
    name: string;
    slug: string;
    status: "draft" | "published";
  };
  rootDomain: string;
};

const statusLabel: Record<SiteCardProps["site"]["status"], string> = {
  draft: "черновик",
  published: "опубликован",
};

export function SiteCard({ site, rootDomain }: SiteCardProps) {
  const publicUrl = `https://${site.slug}.${rootDomain}`;
  return (
    <Card>
      <CardHeader>
        <CardTitle>{site.name}</CardTitle>
        <CardDescription>
          {statusLabel[site.status]} · {site.slug}.{rootDomain}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex gap-2">
        <Button asChild size="sm">
          <Link href={`/sites/${site.id}/editor`}>Редактор</Link>
        </Button>
        {site.status === "published" ? (
          <Button asChild size="sm" variant="outline">
            <a href={publicUrl} target="_blank" rel="noreferrer">
              Открыть
            </a>
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
