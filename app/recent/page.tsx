import BackButton from "@/components/BackButton";
import { FolderList } from "@/components/FolderList";
import { getFile } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
 

export default async function RecentPage() {
  const files =  await getFile();

  if (!files) {
    return <p>Files not found</p>;
  }
  return (
    <div className="space-y-4">
      <div className="flex gap-5 items-center">
        <Link href={"/"}>
          <Image src="/Icons/back.svg" width={20} height={20} alt={"back"} />
        </Link>
        <h1 className="text-xl font-bold">Recent</h1>
      </div>
      <FolderList nodes={files} />
    </div>
  );
}
