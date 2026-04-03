import type { Metadata } from "next";
import "./globals.css";
import MainHeader from "../components/MainHeader"
import Footer from "../components/Footer"

export const metadata: Metadata = {
  title: "EcoSafe Bharat - Environment & Animal Safety",
  description: "Awareness and Reporting platform for Nature",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        < MainHeader />
        {children}
        <Footer />
      </body>
    </html>
  )
}