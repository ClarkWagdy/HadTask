 
import { findFolder } from '@/lib/data';
import { CreateFolderButton } from '@/components/CreateFolderButton';
import { FolderList } from '@/components/FolderList';
import { CreateFileButton } from '@/components/CreateFileButton';
 import BackButton from '@/components/BackButton';

interface Props {
  params: { id: string };
}

export default async function FolderPage({ params }: Props) {
  const folder = await findFolder(params.id);
  if (!folder) {
    return <p>Folder not found</p>;
  }
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <BackButton folder={folder} />
        <h1 className="text-xl font-bold">{folder.name}</h1>
        <div className="flex gap-2">
          <CreateFolderButton parentid={params.id} />
          <CreateFileButton parentid={params.id} />
        </div>
      </div>
      {/* TODO: allow creating files */}
      <FolderList nodes={folder.children} />
    </div>
  );
}
