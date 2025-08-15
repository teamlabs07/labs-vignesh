import type { Metadata } from "next";
import { Bebas_Neue, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar";
import ConditionalFooter from "./components/ConditionalFooter";
import { AuthProvider } from "../lib/auth-context";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "LABS - Digital Learning Platform",
  description: "Premium online courses and digital products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${montserrat.variable} font-montserrat antialiased`}
        suppressHydrationWarning={true}
      >
        <AuthProvider>
          <Navbar />
          {children}
          <ConditionalFooter />
        </AuthProvider>
      </body>
    </html>
  );
}
