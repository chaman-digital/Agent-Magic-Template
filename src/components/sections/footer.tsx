"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer className="w-full bg-background border-t py-12">
      <div className="container px-4 md:px-8 mx-auto flex flex-col items-center justify-center gap-6">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-xl">SkyAgent</span>
        </div>
        <p className="text-muted-foreground text-center text-sm max-w-md">
          Your template for building AI-powered agents with Magic UI.
        </p>
        <div className="flex gap-4 text-sm text-muted-foreground mt-4">
          <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
        </div>
        <div className="text-xs text-muted-foreground mt-8">
          © {new Date().getFullYear()} SkyAgent. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
