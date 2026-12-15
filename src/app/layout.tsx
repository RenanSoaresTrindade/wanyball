import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WANYBALL — Digital Universe",
  description: "Tecnologia, personalidade e criatividade. O universo digital de Renan Soares.",
  applicationName: "WANYBALL",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "WANYBALL — Digital Universe",
    description: "Building ideas. Exploring technology. Creating possibilities.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#070710",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}