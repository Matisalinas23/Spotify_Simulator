import { allPlaylists, songs as allSongs } from "@/lib/data";

export async function GET({ params, request }) {
    // get id from the url
    const { url } = request
    const urlUbject = new URL(url)
    const id = urlUbject.searchParams.get('id')
    
    const playlist = allPlaylists.find(playlist => playlist.id === id)
    const songs = allSongs.filter(song => song.albumId === playlist?.albumId)

    return new Response(
        JSON.stringify({ playlist, songs }),
        { headers: { "content-type": "aplication/json" },
    })
}