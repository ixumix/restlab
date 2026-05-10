import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Вход</CardTitle>
          <CardDescription>Введите email и пароль владельца заведения.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input type="email" placeholder="owner@example.com" />
          </div>
          <div>
            <label className="text-sm font-medium">Пароль</label>
            <Input type="password" placeholder="••••••••" />
          </div>
          <Button className="w-full">Войти</Button>
          <p className="text-center text-sm text-muted-foreground">
            Нет аккаунта? <Link className="font-medium text-foreground" href="/register">Зарегистрироваться</Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
