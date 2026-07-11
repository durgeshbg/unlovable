import { cn } from "@/lib/utils"
import { File, FolderClosed, FolderOpen } from "lucide-react"
import { useState } from "react"
import type { FileTreeNode } from "./types"

interface FileTreeItemProps {
  node: FileTreeNode
  depth: number
  activePath: string
  onSelect: (path: string) => void
}

const FileTreeItem = ({
  node,
  depth,
  activePath,
  onSelect,
}: FileTreeItemProps) => {
  const [expanded, setExpanded] = useState(true)
  const isActive = node.isFile && node.path === activePath

  if (node.isFile) {
    return (
      <button
        type="button"
        onClick={() => onSelect(node.path)}
        className={cn(
          "flex w-full items-center gap-1.5 truncate rounded px-2 py-1 text-left text-xs hover:bg-muted",
          isActive && "bg-muted text-foreground"
        )}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        {isActive ? (
          <File className="size-3.5 shrink-0 opacity-60" />
        ) : (
          <File className="size-3.5 shrink-0 opacity-40" />
        )}
        <span className="truncate">{node.name}</span>
      </button>
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-center gap-1.5 truncate rounded px-2 py-1 text-left text-xs hover:bg-muted"
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        {expanded ? (
          <FolderOpen className="size-3.5 shrink-0 opacity-60" />
        ) : (
          <FolderClosed className="size-3.5 shrink-0 opacity-60" />
        )}
        <span className="truncate">{node.name}</span>
      </button>
      {expanded
        ? node.children.map((child) => (
            <FileTreeItem
              key={child.path}
              node={child}
              depth={depth + 1}
              activePath={activePath}
              onSelect={onSelect}
            />
          ))
        : null}
    </div>
  )
}

export default FileTreeItem
