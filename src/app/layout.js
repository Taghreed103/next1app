
"use client"

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/Navbar";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body

         suppressHydrationWarning//منع  ايرور  في الكونسل 

      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
