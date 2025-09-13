"use client";
import { addFile, FileNode, FolderNode } from "@/lib/data";
import { getFileType } from "@/lib/getFileType";
import Image from "next/image";
import { ReactNode, useEffect } from "react";
import FileIcon from "./FileIcon";

type ModalProps = {
  isOpen: boolean;
  onClose: any;
  file?: FileNode;
};

export default function Filepreview({ isOpen, onClose, file }: ModalProps) {
   if (!isOpen) return null;
 
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal content */}
      <div className="relative  bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-lg z-10 animate-fadeIn">
        <div className="flex justify-between items-center mb-4">
          <h4> {file?.name.split(".")[0]}</h4>
          <button
            onClick={onClose}
            className="  text-gray-500 hover:text-gray-800"
          >
            ✖
          </button>
        </div>

        <div className="flex justify-center max-h-[70vh] overflow-auto">
          {getFileType(file?.name || "", true) === "image" && (
            <Image
              src={`/${file?.name}`}
              width={250}
              height={250}
              alt={file?.name || ""}
            />
          )}

          {(getFileType(file?.name || "", true) === "document" ||
            getFileType(file?.name || "", true) === "text") && (
            <iframe
              src={`/${file?.name}`}
              className="w-[80vw] h-[70vh] rounded-lg border"
            />
          )}

          {getFileType(file?.name || "", true) === "video" && (
            <video
              src={`/${file?.name}`}
              controls
              className="w-full max-w-2xl rounded-lg shadow-lg"
            />
          )}
          {getFileType(file?.name || "", true) === "audio" && (
            <audio
              src={`/${file?.name}`}
              controls
              className="w-full max-w-xl"
            />
          )}
          {(getFileType(file?.name || "", true) === "spreadsheet" ||
            getFileType(file?.name || "", true) === "archive") && (
            <div className="flex flex-col items-center gap-4">
              <FileIcon node={file as FileNode} />
              <button onClick={() => window.open(`/${file?.name}`)}>
                <Image
                  src={"/Icons/download.svg"}
                  width={50}
                  height={50}
                  alt={`Download ${file?.name}`}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
