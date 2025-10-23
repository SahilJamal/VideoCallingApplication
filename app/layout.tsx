import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import NavBar from "@/components/layout/NavBar";
import Container from "@/components/layout/Container";
import ScoketProvider from "@/providers/ScoketProvider";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ConnectPro",
  description:
    "Video Conferencing App - WebRTC and webScoket and UDP Netwoking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${cn(geistSans.variable || geistMono.variable || 'antialiased', 'relative')}`}
        >
          <ScoketProvider>
          <main className="flex flex-col min-h-screen bg-secondary">
            <NavBar />
            <Container>{children}</Container>
          </main>
          </ScoketProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
