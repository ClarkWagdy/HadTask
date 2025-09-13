'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export function CreateFolderButton({ parentid }: { parentid ?:string  }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const router = useRouter();

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className=" px-2 py-1 rounded hover:bg-slate-100   bg-white"
      >
        <Image
          src="/Icons/addFolder.svg"
          width={40}
          height={40}
          alt={"Add new folder"}
        />
      </button>
      {open && (
        <form
          className="fixed inset-0 flex items-center justify-center bg-black/40"
          onSubmit={async (e) => {
            e.preventDefault();
            const trimmed = name.trim();
            if (trimmed) {
              await fetch(`/api/folders/${parentid ? parentid : "root"}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: trimmed }),
              });
              router.refresh();
            }
            setOpen(false);
            setName("");
          }}
        >
          <div className="bg-white p-4 rounded space-y-2">
            <h4 className="text-gray-700 font-bold">Create new folder</h4>
            <input
              autoFocus
              name="name"
              className="border p-1"
              placeholder="Folder Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="flex gap-2 justify-end">
              <button type="submit" className="border px-2 py-1 rounded">
                Create
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="border px-2 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}
    </>
  );
}
