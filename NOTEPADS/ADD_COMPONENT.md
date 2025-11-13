# Guide: Adding a New Component

This guide walks you through all the steps needed to add a new component to your component library. The process includes creating the component, documentation, examples, and registry files for easy installation via `pnpm dlx shadcn@latest add`.

---

## Table of Contents

1. [Quick Overview](#quick-overview)
2. [Step-by-Step Instructions](#step-by-step-instructions)
3. [File Structure Reference](#file-structure-reference)
4. [Registry Setup for shadcn CLI](#registry-setup-for-shadcn-cli)
5. [Example: Adding the Card Component](#example-adding-the-card-component)

---

## Quick Overview

To add a new component named `example-component`, you need to create:

1. **Component file**: `src/components/ui/example-component.tsx` - The actual UI component
2. **Example file**: `src/examples/ui/example-component.tsx` - Demo usage of the component
3. **Documentation**: `src/markdown/components/example-component.mdx` - MDX documentation page
4. **Registry file**: `public/r/example-component.json` - JSON file for shadcn CLI installation
5. **Register in data**: Update `src/data/components.ts` to add the component to the sidebar

---

## Step-by-Step Instructions

### Step 1: Create the Component File

**Location**: `src/components/ui/[component-name].tsx`

This is your actual UI component that users will install and use.

**Template:**

```tsx
import * as React from "react"
import { cn } from "@/lib/utils"

function YourComponent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="your-component"
      className={cn(
        "rounded-base border-2 border-border bg-background text-foreground font-base shadow-shadow",
        className,
      )}
      {...props}
    />
  )
}

export { YourComponent }
```

**Key points:**
- Use `data-slot` attributes for semantic identification
- Use the `cn()` utility for className merging
- Use design tokens: `rounded-base`, `border-border`, `bg-background`, `text-foreground`, `font-base`, `shadow-shadow`
- Export all components/functions at the bottom

---

### Step 2: Create the Example File

**Location**: `src/examples/ui/[component-name].tsx`

This shows how to use your component and will be displayed on the docs page.

**Template:**

```tsx
import { YourComponent } from "@/components/ui/your-component"

export default function YourComponentDemo() {
  return (
    <YourComponent className="w-full max-w-sm">
      {/* Example usage */}
      <h3>Hello World</h3>
      <p>This is an example of your component</p>
    </YourComponent>
  )
}
```

**Key points:**
- Must be a default export
- Name it `[ComponentName]Demo`
- Show practical, realistic usage
- Keep it simple but meaningful

---

### Step 3: Create the MDX Documentation

**Location**: `src/markdown/components/[component-name].mdx`

This is the documentation page that users will see. It's written in MDX (Markdown with JSX).

**Template:**

```mdx
---
title: Your Component
description: A brief description of what your component does.
shadcnDocsLink: https://ui.shadcn.com/docs/components/your-component
---

<ComponentPreview component="your-component">
  ```tsx file=<rootDir>/src/examples/ui/your-component.tsx
  ```
</ComponentPreview>

## Installation

<Installation component="your-component">
  ```tsx file=<rootDir>/src/components/ui/your-component.tsx
  ```
</Installation>

## Usage

```ts
import { YourComponent } from "@/components/ui/your-component"
```

```tsx
<YourComponent>
  Content goes here
</YourComponent>
```

## Examples

### Basic Example

Description of the example.

<ComponentPreview component="your-component" example="basic">
  ```tsx file=<rootDir>/src/examples/ui/your-component/basic.tsx
  ```
</ComponentPreview>

## API Reference

### YourComponent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | string | - | Additional CSS classes |
| children | ReactNode | - | Content to display |
```

**Key sections:**
- **Frontmatter**: Title, description, optional shadcn docs link
- **ComponentPreview**: Shows live preview + code
- **Installation**: Shows how to install via CLI
- **Usage**: Import statement and basic usage
- **Examples**: Additional variations (optional)
- **API Reference**: Props table (optional)

**The "On this page" table of contents** is automatically generated from your MDX headings (##, ###).

---

### Step 4: Create the Registry File

**Location**: `public/r/[component-name].json`

This JSON file allows users to install your component via `pnpm dlx shadcn@latest add your-component`.

**Template:**

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "name": "your-component",
  "type": "registry:ui",
  "title": "Your Component",
  "files": [
    {
      "path": "src/components/ui/your-component.tsx",
      "content": "PASTE YOUR COMPONENT CODE HERE AS A JSON-ESCAPED STRING",
      "type": "registry:ui"
    }
  ]
}
```

**Important:**
- The `content` field must contain your component code as a JSON string
- Use `\r\n` for line breaks, `\"` for quotes
- The easiest way is to copy from an existing registry file and replace the content

**For components with dependencies:**

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "name": "your-component",
  "type": "registry:ui",
  "title": "Your Component",
  "dependencies": ["lucide-react"],
  "registryDependencies": ["button", "input"],
  "files": [
    {
      "path": "src/components/ui/your-component.tsx",
      "content": "...",
      "type": "registry:ui"
    }
  ]
}
```

- **dependencies**: npm packages to install
- **registryDependencies**: other components from your registry that are required

---

### Step 5: Register the Component in the Data File

**Location**: `src/data/components.ts`

Add your component to the COMPONENTS array:

```typescript
import YourComponentDemo from "@/examples/ui/your-component"

const COMPONENTS: Component[] = [
  // ... existing components
  {
    name: "Your Component",
    exampleComponent: YourComponentDemo,
    theme: "neobrutalism", // or "neumorphism"
  },
]
```

**With multiple examples:**

```typescript
import YourComponentDemo from "@/examples/ui/your-component"
import YourComponentBasic from "@/examples/ui/your-component/basic"
import YourComponentAdvanced from "@/examples/ui/your-component/advanced"

const COMPONENTS: Component[] = [
  // ... existing components
  {
    name: "Your Component",
    exampleComponent: YourComponentDemo,
    examples: {
      default: YourComponentDemo,
      basic: YourComponentBasic,
      advanced: YourComponentAdvanced,
    },
    theme: "neobrutalism",
  },
]
```

**If it's not a shadcn component:**

```typescript
{
  name: "Your Component",
  exampleComponent: YourComponentDemo,
  notShadcn: true,
  theme: "neumorphism",
}
```

---

## File Structure Reference

```
project/
├── src/
│   ├── components/
│   │   └── ui/
│   │       └── your-component.tsx        # The actual component
│   ├── examples/
│   │   └── ui/
│   │       ├── your-component.tsx         # Main demo
│   │       └── your-component/            # Optional: multiple examples
│   │           ├── basic.tsx
│   │           └── advanced.tsx
│   ├── markdown/
│   │   └── components/
│   │       └── your-component.mdx         # Documentation page
│   └── data/
│       └── components.ts                   # Register here
└── public/
    └── r/
        └── your-component.json             # Registry file for CLI
```

---

## Registry Setup for shadcn CLI

### How Users Install Your Component

Users can install components from your registry using:

```bash
pnpm dlx shadcn@latest add https://yourdomain.com/r/your-component
```

Or if you set up a registry URL in their `components.json`:

```bash
pnpm dlx shadcn@latest add your-component
```

### Setting Up components.json (User Side)

Users need a `components.json` file in their project root:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {
    "default": "https://yourdomain.com/r"
  }
}
```

### Registry File Format Details

The registry JSON file tells shadcn CLI:
1. What files to create
2. What dependencies to install
3. What other components are needed

**Full example with all options:**

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "name": "card",
  "type": "registry:ui",
  "title": "Card",
  "description": "Displays a card with header, content, and footer.",
  "dependencies": ["react", "lucide-react"],
  "devDependencies": [],
  "registryDependencies": ["button"],
  "files": [
    {
      "path": "src/components/ui/card.tsx",
      "content": "...",
      "type": "registry:ui"
    }
  ],
  "tailwind": {
    "config": {
      "theme": {
        "extend": {
          "colors": {
            "card": "hsl(var(--card))"
          }
        }
      }
    }
  }
}
```

---

## Example: Adding the Card Component

Let's walk through the Card component as a complete example:

### 1. Component File (`src/components/ui/card.tsx`)

```tsx
import * as React from "react"
import { cn } from "@/lib/utils"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-base flex flex-col shadow-shadow border-2 gap-6 py-6 border-border bg-background text-foreground font-base",
        className,
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6",
        className,
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("font-heading leading-none", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  )
}

export { Card, CardHeader, CardTitle, CardContent }
```

### 2. Example File (`src/examples/ui/card.tsx`)

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <Button type="submit" className="w-full">Login</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
```

### 3. Documentation (`src/markdown/components/card.mdx`)

```mdx
---
title: Card
description: Displays a card with header, content, and footer.
shadcnDocsLink: https://ui.shadcn.com/docs/components/card
---

<ComponentPreview component="card">
  ```tsx file=<rootDir>/src/examples/ui/card.tsx
  ```
</ComponentPreview>

## Installation

<Installation component="card">
  ```tsx file=<rootDir>/src/components/ui/card.tsx
  ```
</Installation>

## Usage

```ts
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
```

```tsx
<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
</Card>
```
```

### 4. Registry File (`public/r/card.json`)

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "name": "card",
  "type": "registry:ui",
  "title": "Card",
  "files": [
    {
      "path": "src/components/ui/card.tsx",
      "content": "[COMPONENT CODE AS JSON STRING]",
      "type": "registry:ui"
    }
  ]
}
```

### 5. Register in Data (`src/data/components.ts`)

```typescript
import CardDemo from "@/examples/ui/card"

const COMPONENTS: Component[] = [
  // ... other components
  {
    name: "Card",
    exampleComponent: CardDemo,
    theme: "neobrutalism",
  },
]
```

---

## Checklist

When adding a new component, verify:

- [ ] Component file created in `src/components/ui/`
- [ ] Example file created in `src/examples/ui/`
- [ ] MDX documentation created in `src/markdown/components/`
- [ ] Registry JSON file created in `public/r/`
- [ ] Component registered in `src/data/components.ts`
- [ ] Component appears in sidebar (check theme: "neobrutalism" or "neumorphism")
- [ ] Documentation page loads at `/docs/[component-name]`
- [ ] "On this page" TOC works (appears on right side)
- [ ] Component can be installed via `pnpm dlx shadcn@latest add`

---

## Tips & Best Practices

1. **Naming**: Use kebab-case for file names, PascalCase for component names
2. **Design Tokens**: Always use the theme tokens (`border-border`, `bg-background`, etc.)
3. **Accessibility**: Use semantic HTML and ARIA attributes
4. **TypeScript**: Use proper types, extend `React.ComponentProps<"element">`
5. **Documentation**: Be clear and concise, show realistic examples
6. **Testing**: Test the component both in the docs and via CLI installation

---

## Common Issues

### Component doesn't appear in sidebar
- Check that you added it to `src/data/components.ts`
- Verify the `theme` property is set correctly
- Restart the dev server

### "On this page" TOC is empty
- Make sure you're using `##` headings in your MDX
- Avoid using single `#` (that's for the title)

### CLI installation fails
- Verify your JSON is valid (no syntax errors)
- Check that the `content` field has properly escaped characters
- Ensure the component name matches across all files

### Component preview doesn't show
- Verify the example file path in the MDX is correct
- Check that the default export is present in the example file
- Ensure the component name in `<ComponentPreview component="...">` matches the file slug

---

## Questions?

If you run into issues, check:
1. Existing components for reference (like `card`, `button`, `image-card`)
2. The dev server logs for errors
3. Browser console for client-side errors

Happy coding! 🎉
