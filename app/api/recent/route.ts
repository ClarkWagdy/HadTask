import { NextResponse } from "next/server";
import { addFile, FileNode, files, findFile, saveData } from "@/lib/data";

 
 
export async function GET() {
  return NextResponse.json(files);
}


export async function POST(req: Request) {
  const { id,name } = await req.json();

  const file = findFile(id);
  if (file) {
    return NextResponse.json({ error: "File in recent" }, { status: 404 });
  }

 
  const res:FileNode[] = [{id,name,type:'file'}, ...files.filter((f) => f.id !== id)];
  files.length = 0;
  files.push(...res.slice(0, 10));
  saveData();
  return NextResponse.json({ success: true, res });
}

