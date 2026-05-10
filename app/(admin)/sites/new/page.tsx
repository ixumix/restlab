import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { siteTypes, templates } from "@/lib/templates";

export default function NewSitePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header>
        <p className="text-sm text-muted-foreground">Wizard</p>
        <h1 className="text-3xl font-bold tracking-tight">Создать сайт заведения</h1>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>1. Тип заведения</CardTitle>
            <CardDescription>Фиксируем тип, чтобы показать релевантные шаблоны.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2">
            {siteTypes.map((type) => (
              <Button key={type.value} variant="secondary" className="justify-start">
                {type.label}
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Шаблон</CardTitle>
            <CardDescription>На MVP показываем 3 production-quality варианта.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {templates.map((template) => (
              <div key={template.id} className="rounded-xl border p-3">
                <p className="font-medium">{template.name}</p>
                <p className="text-sm text-muted-foreground">{template.mood}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3. Название и slug</CardTitle>
            <CardDescription>После создания откроется editor draft.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Название</label>
              <Input placeholder="Кафе Берёза" />
            </div>
            <div>
              <label className="text-sm font-medium">Slug</label>
              <Input placeholder="cafe-bereza" />
            </div>
            <Button className="w-full">
              Создать draft <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
