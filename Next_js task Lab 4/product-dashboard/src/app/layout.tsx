import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";

export const metadata: Metadata = {
  title: "Product Dashboard",
  description: "Product Inventory dashboard built with Next.js",
};

const themeScript = `
  try {
    if (localStorage.getItem("theme") == "dark") {
      document.documentElement.classList.add("dark")
    }
  } catch (e) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }}></script>
      </head>
      <body className="min-h-screen bg-stone-50 font-sans text-stone-900 antialiased dark:bg-stone-950 dark:text-stone-100">
        <Navbar></Navbar>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
          {children}
        </main>
      </body>
    </html>
  );
}