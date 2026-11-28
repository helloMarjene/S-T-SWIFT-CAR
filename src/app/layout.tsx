import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "T&S Swift Car Wash Services | Your Car, Our Priority",
  description: "Professional car washing and detailing at The Voice Mall & Hotel, Bwebajja. Open daily from 7:00 AM to 8:00 PM.",
  applicationName: "T&S Swift Car Wash Services",
  icons: { icon: "/logo/ts-swift-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body><MotionConfig reducedMotion="user">{children}</MotionConfig></body></html>;
}
