import { LinkButton, Logo } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <Logo className="size-14 text-navy-900" core="#0ea5e9" />
      <h1 className="text-2xl font-extrabold text-navy-900">Cette page n’existe pas</h1>
      <p className="max-w-md text-slate-600">L’adresse est peut-être incomplète, ou le contenu a été supprimé.</p>
      <LinkButton href="/dashboard">Aller au tableau de bord</LinkButton>
    </main>
  );
}
