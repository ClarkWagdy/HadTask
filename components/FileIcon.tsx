 import { FileNode, FolderNode } from "@/lib/data";
import { getFileType } from "@/lib/getFileType";
import Image from "next/image";
 
 

export default function FileIcon({ node }: { node: FolderNode | FileNode }) {
 
  return (
    <div className="flex flex-col items-center  max-w-[100px]  max-h-[150px] overflow-hidden">
      {node.type === "file" ? (
        <Image
          src={`/${getFileType(node.name)}`}
          height={100}
          width={100}
          alt={node.name}
        />
      ) : node.type === "folder" && node.children.length > 0 ? (
        <div className="relative w-24 h-24">
          <Image
            src={"/Icons/Folderback.svg"}
            height={100}
            width={100}
            alt={node.name}
            className="absolute top-0 left-0"
          />
          <Image
            src={`/${getFileType(
              node.children.find((child) => child.type === "file")?.name ||
                "Icons/Folder.svg",
            )}`}
            height={100}
            width={100}
            alt={node.name}
            className="absolute bottom-0 right-0 p-[20px] max-h-[95%] object-cover left-0"
          />
          <Image
            src={"/Icons/Folderfront.svg"}
            height={100}
            width={100}
            alt={node.name}
            className="absolute top-0 left-0"
          />
        </div>
      ) : (
        <Image
          src={"/Icons/Folder.svg"}
          height={100}
          width={100}
          alt={node.name}
        />
      )}
      <p className="text-gray-500 p-0 m-0 text-[14px] max-w-[100px]">
        {node.name}
      </p>
    </div>
  );
}
