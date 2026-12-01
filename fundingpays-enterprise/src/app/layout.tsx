import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Fundingpays | Trade Your Edge",
  description: "Fundingpays proprietary trading challenges and trader workspace."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
