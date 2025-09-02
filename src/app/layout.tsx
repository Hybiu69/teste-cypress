import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Teste Cypress",
  description: "cypress",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body >
        {children}
      </body>
    </html>
  );
}
