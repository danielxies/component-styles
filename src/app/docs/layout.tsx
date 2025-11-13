"use client"

import Sidebar from "@/components/app/sidebar"
import { createContext, useContext, useState } from "react"

const SidebarWidthContext = createContext({
  width: 250,
  setWidth: (width: number) => {},
})

export const useSidebarWidth = () => useContext(SidebarWidthContext)

export default function MainDocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [width, setWidth] = useState(250)

  return (
    <SidebarWidthContext.Provider value={{ width, setWidth }}>
      <Sidebar />
      {children}
    </SidebarWidthContext.Provider>
  )
}
