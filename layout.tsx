import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "OFPPT CONNECT", template: "%s · OFPPT CONNECT" },
  description:
    "Groupes d’étude, cours en ligne, ressources, stages et emplois : la communauté des stagiaires OFPPT du Maroc.",
  // Les liens personnels ne doivent jamais partir vers un autre site.
  referrer: "same-origin",
};

export const viewport: Viewport = { themeColor: "#0a1931" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
