import { Suspense } from "react";

// The part that waits for the song's ID
async function SongDetails({ params }: { params: Promise<{ mbid: string }> }) {
    const { mbid} = await params;

    return <p className="mt-2">Song ID: {mbid}</p>
}

// The part that doesn't change
export default function SongPage({
    params,
}: {
    params: Promise<{ mbid: string}>;
}) {
    return (
        <main className="mx-auto w-full max-w-2xl px-6 py-16">
            <h1 className="text-4xl font-bold">Similar songs</h1>

            <Suspense fallback={<p className="mt-8">Loading...</p>}>
            <SongDetails params={params} />
            </Suspense>
        </main>
    );
}
