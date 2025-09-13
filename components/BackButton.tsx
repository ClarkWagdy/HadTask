import { findPrevFolder } from "@/lib/data";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";

export default function BackButton(folder:any) {
 
  const referer = findPrevFolder(folder?.folder?.id) ? `/folder/${findPrevFolder(folder?.folder?.id)}` : '/';

  return (
    <Link href={referer}>
      <Image src="/Icons/back.svg" width={20} height={20} alt={"back"} />
    </Link>
  );
}
