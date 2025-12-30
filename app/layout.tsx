import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ravive.me - Redonnez vie à vos documents anciens",
  description: "Restaurez vos permis de conduire, photos de famille, et documents administratifs en quelques clics. Vos données restent chez vous, pour toujours.",
  manifest: "/manifest.json",
  themeColor: "#2563eb",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Ravive.me",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
