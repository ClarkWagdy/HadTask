function getFileType(filename: string,justtype?:boolean): string {
  const ext = filename.split(".").pop()?.toLowerCase();
  if (!ext) return "unknown";

  const map: Record<string, string> = {
    jpg: "image",
    jpeg: "image",
    png: "image",
    gif: "image",
    webp: "image",
    svg: "image",
    pdf: "document",
    doc: "document",
    docx: "document",
    xls: "spreadsheet",
    xlsx: "spreadsheet",
    ppt: "presentation",
    pptx: "presentation",
    txt: "text",
    mp3: "audio",
    mp4: "video",
    avi: "video",
    mkv: "video",
    zip: "archive",
    rar: "archive",
  };
if(justtype)
  return map[ext] || "unknown";
  
return map[ext] === "image"?filename: "Icons/"+map[ext]+ ".svg" || "unknown";
}

export { getFileType };