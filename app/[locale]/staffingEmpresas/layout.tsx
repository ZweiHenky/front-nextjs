import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "../globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Azkait Staffing",
  description: "Plataforma de contratación tech",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${poppins.variable} font-poppins antialiased`}>{children}</body>
    </html>
  )
}
