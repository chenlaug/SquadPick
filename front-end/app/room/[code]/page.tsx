import { CopyButton } from "@/components/Button/CopyButton";
import getRoom from "@/lib/Api/Room/getRoom";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = {
  params: Promise<{
    code: string;
  }>;
};

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading room...</p>}>
      <RoomContent params={params} />
    </Suspense>
  );
}

async function RoomContent({ params }: Props) {
  const { code } = await params;
  const room = await getRoom(code);
  if (!room) notFound();

  return (
    <div>
      <h1>Room : {room.code}</h1>
      <CopyButton value={room.code} />
    </div>
  );
}
