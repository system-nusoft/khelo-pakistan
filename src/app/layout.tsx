import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.scss";

const konnect = localFont({
  src: [
    { path: "./fonts/Konnect-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Konnect-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Konnect-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Konnect-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Konnect-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Konnect-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-konnect",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${konnect.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
