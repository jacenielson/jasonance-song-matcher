import { Suspense } from "react";
import AddButton from "@/components/AddButton";
import Link from "next/link";

type SimilarSong = {
  recording_mbid: string;
  recording_name: string;
  artist_credit_name: string;
  release_name: string;
  score: number;
};

const ALGORITHM =
  "session_based_days_7500_session_300_contribution_5_threshold_15_limit_50_skip_30";

// Ask the service for somilar songs
async function getSimilarSongs(mbid: string): Promise<SimilarSong[]> {
  const url = `https://labs.api.listenbrainz.org/similar-recordings/json?recording_mbids=${mbid}&algorithm=${ALGORITHM}`;
  const response = await fetch(url);
  return response.json();
}

// The part that waits for the song's ID
async function SongDetails({ params }: { params: Promise<{ mbid: string }> }) {
  const { mbid } = await params;
  const songs = await getSimilarSongs(mbid);
  return (
    <>
      {songs.length === 0 && <p className="mt-6">No similar songs found.</p>}

      <ul className="mt-6 space-y-3">
        {songs.map((song) => (
          <li key={song.recording_mbid}>
            <Link
              href={`/song/${song.recording_mbid}`}
              className="font-medium hover:underline"
            >
              {song.recording_name}
            </Link>
            <p className="text-sm text-zinc-500">
              {song.artist_credit_name} · {song.release_name}
            </p>
            <AddButton song={song} />
          </li>
        ))}
      </ul>
    </>
  );
}

// The part that doesn't change
export default function SongPage({
  params,
}: {
  params: Promise<{ mbid: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <Link href="/" className="font-medium hover:underline">
        Back to search
      </Link>
      <h1 className="text-4xl font-bold">Similar songs</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <SongDetails params={params} />
      </Suspense>
    </main>
  );
}
