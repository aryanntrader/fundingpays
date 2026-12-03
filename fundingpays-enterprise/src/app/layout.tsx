import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Fundingpays | Your Skill. Our Capital.",
  description: "Choose your Fundingpays trading challenge account, follow the trading objectives and show your discipline.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="light"><body>{children}</body></html>;
}
