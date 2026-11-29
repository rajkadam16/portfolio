import type { Metadata, Viewport } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { JsonLd } from "@/components/seo/json-ld";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

export const metadata: Metadata = {
  title: "Raj Shankar Kadam — Software Developer",
  description:
    "Software Developer building, testing, debugging, and securing REST API-driven web applications and internal business software in Python, Java, PHP, and JavaScript.",
  keywords: [
    "Raj Kadam",
    "Raj Shankar Kadam",
    "Software Developer",
    "Python",
    "Java",
    "PHP",
    "React",
    "Angular",
    "Spring Boot",
    "Flask",
    "MySQL",
    "MongoDB",
    "WordPress",
    "Mumbai",
  ],
  authors: [{ name: "Raj Shankar Kadam" }],
  openGraph: {
    title: "Raj Shankar Kadam — Software Developer",
    description:
      "Software Developer specializing in Python, Java, PHP, JavaScript, REST APIs, and AI-enabled web applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raj Shankar Kadam — Software Developer",
    description:
      "Software Developer specializing in Python, Java, PHP, JavaScript, REST APIs, and AI-enabled web applications.",
  },
  verification: {
    google: "glOgJiE3J3QcRzKBjhV5Z8XePfAWuWisJvZgLzSL_KY",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0C" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <JsonLd />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
