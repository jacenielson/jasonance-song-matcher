"use client";

import { usePlaylist, savePlaylist, type PlaylistSong } from "@/lib/playlist";

export default function AddButton({ song }: { song: PlaylistSong}) {
    const playlist = usePlaylist();
    const added = playlist.some((item) => item.recording_mbid === song.recording_mbid);

    function handleClick() {

        const updated = added
        ? playlist.filter((item) => item.recording_mbid !== song.recording_mbid) : [...playlist, song];

        savePlaylist(updated);
    }

    return (
        <button
        onClick={handleClick}
        className="rounded border px-3 py-1 text-sm"
        >
          {added ? "Added" : "Add"}
        </button>
    );
}
