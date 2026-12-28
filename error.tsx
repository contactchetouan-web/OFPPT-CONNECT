"use client";

import { Button, Logo } from "@/components/ui";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <Logo className="size-14 text-navy-900" core="#0ea5e9" />
      <h1 className="text-2xl font-extrabold text-navy-900">La page n’a pas pu s’afficher</h1>
      <p className="max-w-md text-slate-600">Le problème est peut-être passager. Réessayez dans un instant.</p>
      <Button onClick={reset}>Réessayer</Button>
    </main>
  );
}
