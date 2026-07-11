import type { FileTreeNode } from "./types"

const insertNode = (
  path: string,
  level: number,
  currentDirectory: FileTreeNode[]
) => {
  const segments = path.split("/")

  if (level === segments.length - 1) {
    currentDirectory.push({
      name: segments[level],
      children: [],
      isFile: true,
      path,
    })
  } else {
    const nextDirectory = currentDirectory.find(
      (directory) => directory.name === segments[level] && !directory.isFile
    )

    if (!nextDirectory) {
      const newDirectory: FileTreeNode = {
        name: segments[level],
        children: [],
        isFile: false,
        path: segments.slice(0, level + 1).join("/"),
      }
      currentDirectory.push(newDirectory)

      insertNode(path, level + 1, newDirectory.children)
    } else {
      insertNode(path, level + 1, nextDirectory.children)
    }
  }
}

export const getFileTree = (paths: string[]) => {
  const root: FileTreeNode[] = []

  paths.forEach((path) => {
    insertNode(path, 0, root)
  })

  const sortNodes = (nodes: FileTreeNode[]) => {
    nodes.sort((a, b) => {
      if (a.isFile !== b.isFile) {
        return a.isFile ? 1 : -1
      }

      return a.name.localeCompare(b.name)
    })

    for (const node of nodes) {
      sortNodes(node.children)
    }
  }

  sortNodes(root)

  return root
}
