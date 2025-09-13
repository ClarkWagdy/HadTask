'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export function CreateFileButton({ parentid }: { parentid?: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [file, setfile] = useState();

  const router = useRouter();

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className=" px-2 py-1 rounded hover:bg-slate-100   bg-white"
      >
        <Image
          src="/Icons/addFile.svg"
          width={35}
          height={35}
          alt={"Add new folder"}
        />
      </button>
      {open && (
        <form
          className="fixed inset-0 flex items-center justify-center bg-black/40"
          onSubmit={async (e) => {
            e.preventDefault();
            const trimmed = name.trim();
            if (!file) return;
            const formData = new FormData();
            formData.append("name", trimmed);
            formData.append("file", file);
            if (trimmed) {
              await fetch(`/api/files/${parentid ? parentid : "root"}`, {
                method: "POST",
                body: formData,
              });
              router.refresh();
            }
            setOpen(false);
            setName("");
          }}
        >
          <div className="bg-white p-4 rounded space-y-2">
            <h4 className="text-gray-700 font-bold">Create new file</h4>
            <input
              name="file"
              className="border p-1"
              placeholder="File"
              type="file"
              onChange={(e: any) => {
                setfile(e.target.files?.[0] || null);
                setName(e.target.files?.[0]?.name || "");
              }}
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
