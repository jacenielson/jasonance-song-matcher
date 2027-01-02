import { useSyncExternalStore } from "react";

export type PlaylistSong = {
    recording_mbid: string;
    recording_name: string;
    artist_credit_name: string;
    release_name: string;
};

function subscribe(callback : () => void) {
    window.addEventListener("storage", callback);
    return () => window.removeEventListener("storage", callback);
}

// Read the playlist, and redraw when change
export function usePlaylist(): PlaylistSong[] {
    const saved = useSyncExternalStore(
        subscribe,
        () => localStorage.getItem("playlist") ?? "[]",
        () => "[]",
    );
    return JSON.parse(saved);
}

// Save playlist and signal change to page
export function savePlaylist(playlist: PlaylistSong[]) {
    localStorage.setItem("playlist", JSON.stringify(playlist));
    window.dispatchEvent(new Event("storage"));
}