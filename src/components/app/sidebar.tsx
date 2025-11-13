"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useRef, useEffect } from "react"

import { MAIN_SIDEBAR, NEOBRUTALISM_LINKS, NEUMORPHISM_LINKS } from "@/data/sidebar-links"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

export default function Sidebar() {
  const pathname = usePathname()
  const [width, setWidth] = useState(250)
  const [isResizing, setIsResizing] = useState(false)
  const sidebarRef = useRef<HTMLDivElement>(null)

  const minWidth = 200
  const maxWidth = 400

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return

      const newWidth = e.clientX
      if (newWidth >= minWidth && newWidth <= maxWidth) {
        setWidth(newWidth)
        // Update CSS variable for the docs layout
        document.documentElement.style.setProperty('--sidebar-width', `${newWidth}px`)
      }
    }

    const handleMouseUp = () => {
      setIsResizing(false)
    }

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isResizing])

  useEffect(() => {
    // Initialize CSS variable
    document.documentElement.style.setProperty('--sidebar-width', `${width}px`)
  }, [])

  return (
    <aside
      ref={sidebarRef}
      style={{ width: `${width}px` }}
      className="scrollbar fixed top-[70px] bg-secondary-background h-[calc(100svh-70px)] max-h-[calc(100svh-70px)] overflow-y-auto border-r-4 lg:block hidden border-border"
    >
      {MAIN_SIDEBAR.map((item, id) => {
        const isFirstHeader = id === 0

        return typeof item === "string" ? (
          item === "Components" ? (
            <div key={id} className="border-b-4 border-border">
              <Link
                href="/docs/components"
                className={cn(
                  "block p-3 text-[1.15rem] font-heading font-bold text-foreground hover:bg-main/20 transition-colors",
                  pathname === "/docs/components" && "bg-main text-main-foreground"
                )}
              >
                {item}
              </Link>
              <AccordionPrimitive.Root type="multiple" defaultValue={["neobrutalism", "neumorphism"]}>
                <AccordionPrimitive.Item value="neobrutalism">
                  <AccordionPrimitive.Header>
                    <AccordionPrimitive.Trigger className={cn(
                      "group flex w-full items-center gap-2 border-t-4 border-border py-2 px-3 text-sm font-bold text-main hover:bg-main/20 transition-colors text-left"
                    )}>
                      <ChevronDown className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 text-white group-data-[state=open]:text-main" />
                      Neo-brutalism
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    {NEOBRUTALISM_LINKS.map((link, linkId) => (
                      <Link
                        key={linkId}
                        href={link.href}
                        className={cn(
                          "block border-t-4 border-border py-2 pl-7 text-sm font-base text-foreground/90 hover:bg-main/70 hover:text-main-foreground transition-colors",
                          link.href === pathname &&
                            "bg-main text-main-foreground hover:bg-main"
                        )}
                      >
                        {link.text}
                      </Link>
                    ))}
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
                <AccordionPrimitive.Item value="neumorphism">
                  <AccordionPrimitive.Header>
                    <AccordionPrimitive.Trigger className={cn(
                      "group flex w-full items-center gap-2 border-t-4 border-border py-2 px-3 text-sm font-bold text-main hover:bg-main/20 transition-colors text-left"
                    )}>
                      <ChevronDown className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 text-white group-data-[state=open]:text-main" />
                      Neumorphism
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    {NEUMORPHISM_LINKS.map((link, linkId) => (
                      <Link
                        key={linkId}
                        href={link.href}
                        className={cn(
                          "block border-t-4 border-border py-2 pl-7 text-sm font-base text-foreground/90 hover:bg-main/70 hover:text-main-foreground transition-colors",
                          link.href === pathname &&
                            "bg-main text-main-foreground hover:bg-main"
                        )}
                      >
                        {link.text}
                      </Link>
                    ))}
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              </AccordionPrimitive.Root>
            </div>
          ) : (
            <div
              key={id}
              className={cn(
                "block border-b-4 border-border p-3 text-[1.15rem] font-heading font-bold text-foreground",
                !isFirstHeader && "mt-8 border-t-0"
              )}
            >
              {item}
            </div>
          )
        ) : (
          <Link
            key={id}
            href={`${item.href}`}
            className={cn(
              "block border-b-4 border-border py-2 px-6 text-sm font-base text-foreground/90 hover:bg-main/70 hover:text-main-foreground transition-colors",
              item.href === pathname &&
                "bg-main text-main-foreground hover:bg-main"
            )}
          >
            {item.text}
          </Link>
        )
      })}
      <div
        onMouseDown={() => setIsResizing(true)}
        className="absolute top-0 right-0 w-1 h-full cursor-col-resize hover:bg-main/30 transition-colors"
      />
    </aside>
  )
}
