import "./globals.css";
import { Big_Shoulders_Display, Archivo } from "next/font/google";

const display = Big_Shoulders_Display({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-display" });
const body = Archivo({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "mēllōw — Drums, mixing and recording",
  description: "Drummer and mixing engineer. Listen to recent work and book a session.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
