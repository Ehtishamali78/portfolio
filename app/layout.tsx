import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ehtisham Ali | Software Engineer",
  description:
    "Portfolio of Ehtisham Ali — software engineering, AI, data science and cloud technologies.",
  metadataBase: new URL("https://ehtishamali78.github.io/portfolio/"),
  openGraph: {
    title: "Ehtisham Ali | Software Engineer",
    description:
      "Software engineering professional working across full-stack development, AI, data and cloud technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
