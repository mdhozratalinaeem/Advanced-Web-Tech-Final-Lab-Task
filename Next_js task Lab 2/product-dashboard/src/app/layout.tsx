import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";

export const metadata: Metadata = {
  title: "Product Dashboard",
  description: "Product Inventory dashboard built with Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Navbar></Navbar>
        {children}
      </body>
    </html>
  );
}