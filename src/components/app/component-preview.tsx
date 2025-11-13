"use client"

import { useState } from "react"
import components from "@/data/components"
import { STARS_EXAMPLES } from "@/data/stars"

import { cn, transformToSlug } from "@/lib/utils"

import { sharedComponents } from "./mdx-components"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import { Grid2X2, Sparkles } from "lucide-react"

export default function ComponentPreview({
  component,
  children,
  example,
  type = "component",
  wrapperClassName,
}: {
  component: string
  children: React.ReactNode
  example?: string
  type?: "star" | "component"
  wrapperClassName?: string
}) {
  const { Tabs, TabsList, TabsTrigger, TabsContent } = sharedComponents
  const [background, setBackground] = useState<"grid" | "flicker">("grid")

  let ExampleComponent: React.ComponentType | undefined

  if (type === "star") {
    const starData = STARS_EXAMPLES[component as keyof typeof STARS_EXAMPLES]
    if (!starData) return null

    ExampleComponent = starData
  } else {
    const componentData = components.find(
      (c) => transformToSlug(c.name) === component,
    )

    if (!componentData) return null

    if (type === "component") {
      ExampleComponent = example
        ? componentData.examples?.[example]
        : componentData.exampleComponent
    }
  }

  if (!ExampleComponent) return null

  return (
    <>
      <Tabs defaultValue="preview" className="w-full">
        <TabsList className="grid w-full border-b-0 grid-cols-2">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <div className="relative">
            <div className="absolute top-4 right-4 z-20 flex gap-2">
              <button
                onClick={() => setBackground("grid")}
                className={cn(
                  "p-2 rounded-base border-2 border-border transition-all",
                  background === "grid"
                    ? "bg-main text-main-foreground shadow-shadow"
                    : "bg-background text-foreground hover:bg-main hover:text-main-foreground"
                )}
                aria-label="Grid background"
              >
                <Grid2X2 className="size-4" />
              </button>
              <button
                onClick={() => setBackground("flicker")}
                className={cn(
                  "p-2 rounded-base border-2 border-border transition-all",
                  background === "flicker"
                    ? "bg-main text-main-foreground shadow-shadow"
                    : "bg-background text-foreground hover:bg-main hover:text-main-foreground"
                )}
                aria-label="Flickering grid background"
              >
                <Sparkles className="size-4" />
              </button>
            </div>
            <div
              className={cn(
                "not-prose flex w-full items-center justify-center z-15 relative border-2 mb-5 min-h-[200px] border-border sm:px-10 px-5 sm:py-20 py-10 shadow-shadow overflow-hidden",
                wrapperClassName,
                background === "grid"
                  ? "bg-[15px_20px] bg-[linear-gradient(to_right,#8080804D_1px,transparent_1px),linear-gradient(to_bottom,#80808090_1px,transparent_1px)] [background-size:40px_40px] bg-secondary-background"
                  : "bg-background"
              )}
            >
              {background === "flicker" && (
                <FlickeringGrid
                  className="absolute inset-0 z-0 [mask-image:radial-gradient(450px_circle_at_center,white,transparent)]"
                  squareSize={4}
                  gridGap={6}
                  color="#60A5FA"
                  maxOpacity={0.5}
                  flickerChance={0.1}
                  height={800}
                  width={800}
                />
              )}
              <div className="relative z-10">
                <ExampleComponent />
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="code">{children}</TabsContent>
      </Tabs>
    </>
  )
}
