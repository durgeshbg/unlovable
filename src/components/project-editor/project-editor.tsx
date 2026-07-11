import Editor, { type BeforeMount } from "@monaco-editor/react"
import { useCallback, useMemo, useState } from "react"

import type { ProjectFile } from "@/lib/sample-project"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import FileTreeItem from "./file-tree-item"
import { getFileTree } from "./helper"

const editorOptions = {
  minimap: { enabled: false },
  fontSize: 13,
  scrollBeyondLastLine: false,
  automaticLayout: true,
  tabSize: 2,
}

const disableLanguageDiagnostics: BeforeMount = (monaco) => {
  const diagnosticsOptions = {
    noSemanticValidation: true,
    noSyntaxValidation: true,
  }

  monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions(
    diagnosticsOptions
  )
  monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions(
    diagnosticsOptions
  )
}

type ProjectEditorProps = {
  files: ProjectFile[]
}

const ProjectEditor = ({ files }: ProjectEditorProps) => {
  const resolvedTheme = useResolvedTheme()
  const [fileContents, setFileContents] = useState<Record<string, string>>(() =>
    Object.fromEntries(files.map((file) => [file.path, file.content]))
  )
  const [activePath, setActivePath] = useState(files[0]?.path ?? "")

  const fileMeta = useMemo(
    () => Object.fromEntries(files.map((file) => [file.path, file])),
    [files]
  )

  const fileTree = useMemo(
    () => getFileTree(Object.keys(fileContents)),
    [fileContents]
  )

  const activeFile = fileMeta[activePath]
  const monacoTheme = resolvedTheme === "dark" ? "vs-dark" : "vs-light"

  const handleEditorChange = useCallback(
    (value: string | undefined) => {
      if (value === undefined) {
        return
      }

      setFileContents((current) => ({
        ...current,
        [activePath]: value,
      }))
    },
    [activePath]
  )

  if (!activeFile) {
    return null
  }

  return (
    <div className="flex h-full min-h-0 w-full overflow-hidden">
      <aside className="flex w-52 shrink-0 flex-col border-r bg-muted/30">
        <div className="border-b px-3 py-2 text-xs font-medium text-muted-foreground">
          File Explorer
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto py-1">
          {fileTree.map((node) => (
            <FileTreeItem
              key={node.path}
              node={node}
              depth={0}
              activePath={activePath}
              onSelect={setActivePath}
            />
          ))}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="border-b px-3 py-2 text-xs text-muted-foreground">
          {activePath}
        </div>
        <div className="min-h-0 flex-1">
          <Editor
            key={activePath}
            path={activePath}
            value={fileContents[activePath]}
            language={activeFile.language}
            theme={monacoTheme}
            beforeMount={disableLanguageDiagnostics}
            onChange={handleEditorChange}
            options={editorOptions}
          />
        </div>
      </div>
    </div>
  )
}

export default ProjectEditor
