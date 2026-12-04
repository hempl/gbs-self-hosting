"use-client"

import MarkdownPreview from "@uiw/react-markdown-preview"
import rehypeSanitize, { defaultSchema } from "rehype-sanitize"
import remarkGfm from "remark-gfm"
import { cn } from "@/lib/utils"

type MarkdownViewerProps = {
  content: string
  className?: string
}

// Removed below: rounded-lg border border-input bg-transparent px-2.5 py-2

const MarkdownViewer = ({ content, className }: MarkdownViewerProps) => {
  return (
    <MarkdownPreview
      source={content}
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[
        [
          rehypeSanitize,
          {
            ...defaultSchema,
            attributes: {
              ...defaultSchema.attributes,
              svg: ["className", "hidden", "viewBox", "fill", "height", "width"],
              path: ["fill-rule", "d"],
              div: ["className", "class", "data-code", ...(defaultSchema.attributes?.div || [])],
            },
            tagNames: [...(defaultSchema.tagNames || []), "svg", "path", "div"],
          },
        ],
      ]}
      className={cn(
        "flex flex-col field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 text-base md:text-sm dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:bg-background",
        className,
      )}
    />
  )
}

export { MarkdownViewer }
