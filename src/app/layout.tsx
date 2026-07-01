import type { Metadata } from "next";
import "./styles/main.scss";

export const metadata: Metadata = {
  title: "Haris Iqbal ",
  description:
    "Portfolio of Haris Iqbal, a Berlin-based full-stack engineer building reliable fintech, healthcare, and data products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
