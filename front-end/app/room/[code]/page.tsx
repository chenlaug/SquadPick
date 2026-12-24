import { CopyButton } from "@/components/Button/CopyButton";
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

  return (
    <div>
      <h1>Room : {code}</h1>
      <CopyButton value={code} />
    </div>
  );
}
