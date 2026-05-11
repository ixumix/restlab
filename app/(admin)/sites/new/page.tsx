import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NewSitePage() {
  return (
    <section className="mx-auto w-full max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Мастер создания сайта</CardTitle>
          <CardDescription>
            Wizard из 4 шагов будет реализован в Sprint 2: тип заведения →
            шаблон → название и slug → готово.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline">
            <Link href="/dashboard">Назад в dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
