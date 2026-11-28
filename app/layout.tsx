import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Joshua Baraka — Software Engineer", description: "Joshua Baraka builds thoughtful digital products and modern web applications." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
