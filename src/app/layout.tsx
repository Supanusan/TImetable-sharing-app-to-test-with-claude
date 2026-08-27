import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Timetable Sharing — Create & Share University Timetables",
    template: "%s | Timetable Sharing",
  },
  description:
    "Create, manage, and share your university timetable with classmates. Discover public timetables, copy schedules, and stay organized — all in one place.",
  keywords: [
    "timetable",
    "university",
    "schedule",
    "student",
    "class schedule",
    "timetable sharing",
    "academic calendar",
  ],
  authors: [{ name: "Timetable Sharing" }],
  openGraph: {
    title: "Timetable Sharing",
    description: "Your timetable. Shared effortlessly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <TooltipProvider delay={300}>
            {children}
          </TooltipProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
