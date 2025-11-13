"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import Link from "next/link"

export default function StylesModal() {
  const [isOpen, setIsOpen] = useState(false)

  const styles = [
    { name: "Neobrutalism", href: "/docs/components/neobrutalism" },
    { name: "Brutalist", href: "/docs/components/brutalist" },
    { name: "Modern", href: "/docs/components/modern" },
  ]

  return (
    <span className="relative inline-block">
      <button
        className="underline decoration-2 underline-offset-4 hover:text-main transition-colors cursor-pointer lowercase"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        styles
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-1/2 -translate-x-1/2 mt-2 z-50"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <div className="bg-background border-2 border-border rounded-base shadow-shadow p-4 min-w-[200px]">
              <div className="flex flex-col gap-2">
                {styles.map((style) => (
                  <Link
                    key={style.name}
                    href={style.href}
                    className="px-4 py-2 rounded-base hover:bg-main hover:text-main-foreground transition-colors border border-transparent hover:border-border"
                  >
                    {style.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  )
}
