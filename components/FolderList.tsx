"use client";
import Link from 'next/link';
import type { FolderNode, FileNode } from '@/lib/data';
import FileIcon from './FileIcon';
import Filepreview from './Filepreview';
import { useState } from 'react';
import { addRecentFile } from '@/lib/addRecent';

export function FolderList({ nodes }: { nodes: Array<FolderNode | FileNode> }) {
 
   const [openModal, setOpenModal] = useState(false);
   const [file, setfile] = useState<FileNode>();

  if (nodes.length===0) {
    return <p className="text-gray-500">(empty)</p>;
  }

  return (
    <ul className="flex flex-row flex-wrap gap-3">
      {nodes.map((node) => {
        if (node.type === "folder") {
          return (
            <li key={node.id}>
              <Link
                href={`/folder/${node.id}`}
                className="block  rounded bg-white hover:bg-gray-100"
              >
                <FileIcon node={node} />
              </Link>
            </li>
          );
        }
        return (
          <li
            key={node.id}
            onClick={() => {setOpenModal(true);
              setfile(node);

              if(window.location.href.includes("recent")) return;
              addRecentFile(node);
            }}
            className="block border p-2 rounded bg-white cursor-pointer"
          >
            {/* TODO: improve file rendering */}

            <FileIcon node={node} />
          </li>
        );
      })}
      <Filepreview isOpen={openModal} onClose={()=>setOpenModal(false)} file={file}/>
    </ul>
  );
}
