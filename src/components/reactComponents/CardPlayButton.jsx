import { Pause, Play } from '@/components/reactComponents/Player'
import { usePlayerStore } from '@/store/playerStore'

export const CardPlayButton = ({ id }) => {
  const { isPlaying, currentMusic, setIsPlaying, setCurrentMusic } = usePlayerStore(state => state)
  const isPlayingPlaylist = isPlaying && currentMusic?.playlist.id === id


  const handleClick = () => {
    if (!isPlaying && currentMusic.playlist?.id == id) {
      setIsPlaying(true)
      return
    }

    if (isPlayingPlaylist) {
        setIsPlaying(false)
        return
    }

    fetch(`/api/get-info-playlist.json?id=${id}`)
    .then(rest => rest.json())
    .then(data => {
      const { songs, playlist } = data

      setCurrentMusic({ songs, playlist, song: songs[0] })
      setIsPlaying(true)
    })
  }

  return (
    <button className='w-12 h-12 p-3.5 rounded-full card-play-button bg-green-500 cursor-pointer' onClick={handleClick}>
      {isPlayingPlaylist ? <Pause /> : <Play />}
    </button>
  )
}
