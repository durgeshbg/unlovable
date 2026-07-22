export const projectKeys = {
  all: ["project"] as const,
  files: () => [...projectKeys.all, "files"] as const,
}
