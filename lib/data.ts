import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

const dataPath = join(process.cwd(), "data.json");
const dataRecentPath = join(process.cwd(), "Recent.json");


export type FileNode = {
  id: string;
  name: string;
  type: "file";
};

export type FolderNode = {
  id: string;
  name: string;
  type: "folder";
  children: Array<FolderNode | FileNode>;
};

export let root: FolderNode = {
  id: "root",
  name: "root",
  type: "folder",
  children: [
    { id: "folder-1", name: "Folder 1", type: "folder", children: [] },
    { id: "folder-2", name: "Folder 2", type: "folder", children: [] },
  ],
};
if (existsSync(dataPath)) {
  root = JSON.parse(readFileSync(dataPath, "utf8"));
}
 

 


export function findFolder(
  id: string,
  current: FolderNode = root,
): FolderNode | null {
  if (current.id === id) return current;
  for (const child of current.children) {
    if (child.type === "folder") {
      const result = findFolder(id, child);
      if (result) return result;
    }
  }
  return null;
}

export function findPrevFolder(
  id: string,
  current: FolderNode = root,
): string | null {
  for (const child of current.children) {
    if (child.id === id) {
      return current.id;
    }
    if (child.type === "folder") {
      const result = findPrevFolder(id, child);
      if (result) return result;
    }
  }
  return null;
}


export let files: FileNode[] = [];
if (existsSync(dataRecentPath)) {
  files = JSON.parse(readFileSync(dataRecentPath, "utf8"));
}
export function getFile(): FileNode[] {
  if (existsSync(dataRecentPath)) {
    files = JSON.parse(readFileSync(dataRecentPath, "utf8"));
  }
  return files;
}

export function findFile(id: string): FileNode | null {
  return files.find((f) => f.id === id) ?? null;
}

export function addFile(node: FileNode) {
  files.push(node);
}


export function saveData() {
  writeFileSync(dataPath, JSON.stringify(root, null, 2));
  writeFileSync(dataRecentPath, JSON.stringify(files, null, 2));

}