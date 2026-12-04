import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "tab-news-ai",
  description: "tab-news-ai",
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
