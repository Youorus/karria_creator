import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "@/providers/theme-provider";
import { QueryProvider } from "@/providers/query-provider";
import { AuthProvider } from "@/providers/auth-provider";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://creator.karria.fr"),
  title: {
    template: "%s | Karria Creator Space",
    default: "Karria Creator Program | L'espace des créateurs premium",
  },
  description: "Plateforme officielle de gestion pour les créateurs du programme Karria. Gérez vos collaborations, suivez vos campagnes et développez votre audience.",
  keywords: ["Karria", "Creator Program", "Marketing d'influence", "TikTok", "Instagram", "SaaS", "Dashboard"],
  authors: [{ name: "Karria" }],
  creator: "Karria",
  publisher: "Karria",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/karria-icon.svg",
    shortcut: "/karria-icon.svg",
    apple: "/logo-icone.png",
  },
  openGraph: {
    title: "Karria Creator Space",
    description: "Rejoignez le programme Creator de Karria et gérez vos campagnes avec des outils premium.",
    url: "https://creator.karria.fr",
    siteName: "Karria Creator",
    images: [
      {
        url: "/full_logo.png",
        width: 1200,
        height: 630,
        alt: "Karria Creator Space",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karria Creator Space",
    description: "Plateforme de gestion premium pour les créateurs Karria.",
    images: ["/full_logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={true}
          disableTransitionOnChange
        >
          <QueryProvider>
            <AuthProvider>
              {children}
              <Toaster position="top-right" richColors />
            </AuthProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
