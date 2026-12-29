import { Suspense } from "react";
import Link from "next/link";

type Song = {
    recording_mbid: string;
    recording_name: string;
    artist_credit_name: string;
    release_name: string;
  };

  // Search the service for similar songs
  async function searchSongs(query: string): Promise<Song[]> {
    const url = `https://labs.api.listenbrainz.org/recording-search/json?query=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    return response.json();
  }

  async function SongSearch({
    searchParams,
  }: {
    searchParams: Promise<{ q?: string }>;
  }) {
    const { q } = await searchParams;
    const songs = q ? await searchSongs(q) : [];

  return (
    <>
      <form className ="mt-8 flex gap-2">
        <input
          name="q"
          defaultValue={q}
          aria-label="Search for a song"
          placeholder="Search for a song"
          className="flex-1 rounded border px-3 py-2"
        />
        <button className="rounded border px-4 py-2">Search</button>
      </form>

      {q && songs.length === 0 && (
        <p className="mt-6">No songs found for &quot;{q}&quot;.</p>
      )}

      <ul className="mt-6 space-y-3">
        {songs.map((song) => (
          <li key={song.recording_mbid}>
            <Link href={`/song/${song.recording_mbid}`}className="font-medium hover:underline">{song.recording_name}</Link>
            <p className="text-sm text-zinc-500">
              {song.artist_credit_name} · {song.release_name}
            </p>
          </li>
        ))}
      </ul>
    </>
  );}
  export default function Home({
    searchParams,
  }: {
    searchParams: Promise<{ q?: string}>;
  }) {
    return (
      <main className="mx-auto w-full max-w-2xl px-6 py-16">
        <h1 className="text-4xl font-bold">Jasonance</h1>
        <p className="mt-2 text-zinc-500">Find songs that share a vibe.</p>

        <Suspense fallback={<p className="mt-8">Loading...</p>}>
          <SongSearch searchParams={searchParams} />
        </Suspense>
      </main>
    );
  }
