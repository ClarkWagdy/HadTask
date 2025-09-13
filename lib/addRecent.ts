import { FileNode } from "./data";

export function addRecentFile(file: FileNode) {
  if (!file) return;

  fetch(`/api/recent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: file.id, name: file.name }),
  });
}