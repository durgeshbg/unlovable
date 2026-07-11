export type FileTreeNode = {
  name: string
  path: string
  children: FileTreeNode[]
  isFile: boolean
}
