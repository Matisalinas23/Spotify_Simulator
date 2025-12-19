import { usePlayerStore } from "@/store/playerStore";
import { useEffect, useRef, useState } from "react"
import Slider from "./Slider";

export const Pause = () => (
    <svg data-encore-id="icon" role="img" aria-hidden="true" viewBox="0 0 16 16">
        <path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7z"></path>
    </svg>
);

export const Play = ({classname}) => (
    <svg className={classname} data-encore-id="icon" role="img" aria-hidden="true" viewBox="0 0 16 16">
        <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288z" fill="#00000"></path>
    </svg>

);

const MinVolume = () => (
    <svg fill="currentColor" data-encore-id="icon" role="presentation" aria-hidden="false" viewBox="0 0 16 16" className="e-91000-icon e-91000-baseline w-5 h-5">
        <path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.64 3.64 0 0 1-1.33-4.967 3.64 3.64 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.14 2.14 0 0 0 0 3.7l5.8 3.35V2.8zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88"></path>
    </svg>
)

const MaxVolume = () => (
    <svg fill="currentColor" data-encore-id="icon" role="presentation" aria-hidden="false" viewBox="0 0 16 16" className="e-91000-icon e-91000-baseline w-5 h-5">
        <path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.64 3.64 0 0 1-1.33-4.967 3.64 3.64 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.14 2.14 0 0 0 0 3.7l5.8 3.35V2.8zm8.683 6.087a4.502 4.502 0 0 0 0-8.474v1.65a3 3 0 0 1 0 5.175z"></path>
    </svg>
)

const MutedVolume = () => (
    <svg fill="currentColor" data-encore-id="icon" role="presentation" aria-hidden="false" viewBox="0 0 16 16" className="e-91000-icon e-91000-baseline w-5 h-5"><path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06"></path><path d="M10.116 1.5A.75.75 0 0 0 8.991.85l-6.925 4a3.64 3.64 0 0 0-1.33 4.967 3.64 3.64 0 0 0 1.33 1.332l6.925 4a.75.75 0 0 0 1.125-.649v-1.906a4.7 4.7 0 0 1-1.5-.694v1.3L2.817 9.852a2.14 2.14 0 0 1-.781-2.92c.187-.324.456-.594.78-.782l5.8-3.35v1.3c.45-.313.956-.55 1.5-.694z"></path></svg>
)

const CurrentSong = ({ title, image, artists }) => {
    return (
        <div className="relative overflow-hidden flex items-center gap-4">
            <picture>
                <img src={image} alt={title} className="w-20 h-20 rounded-lg" />
            </picture>

            <div className="flex flex-col">
                <h3 className="font-bold text-sm">
                    {title}
                </h3>

                <span className="text-sm text-neutral-400">{artists.join(', ')}</span>
            </div>
        </div>
    )
}

const SongControl = ({ audio }) => {
    const [currentTime, setCurrentTime] = useState()

    useEffect(() => {
        audio.current.addEventListener("timeupdate", handleTimeUpdate)
        return () => {
            audio.current.removeEventListener("timeupdate", handleTimeUpdate)
        }
    })

    const handleTimeUpdate = () => {
        setCurrentTime(audio.current.currentTime)
    }

    const formatTime = time => {
        if (time == null) return '0:00'

        const minutes = Math.floor(time/60)
        const seconds = Math.floor(time%60)

        return `${minutes}:${seconds.toString().padStart(2, '0')}`
    }

    const duration = audio?.current?.duration

    return (
        <div className="w-full text-sm flex items-center justify-center gap-x-4">
            <span className='w-10 opacity-60'>{currentTime ? formatTime(currentTime) : "0:00"}</span>
            <Slider
                onValueChange={(value) => {
                    const [newCurrentTime] = value
                    audio.current.currentTime = newCurrentTime
                    console.log(newCurrentTime)

                }}
                defaultValue={[0]}
                value={[currentTime]}
                max={duration ?? 0}
                className="relative group h-5 w-full select-none touch-none cursor-pointer flex items-center"
            />
            <span className="opacity-60">{duration ? formatTime(duration) : "0:00"}</span>
        </div>
    )
}

const VolumeControl = ({ audioRef }) => {
    const { volume, setVolume } = usePlayerStore(state => state)
    const previusVolumeRef = useRef(volume)

    const handleChangeValue = (value) => {
      const [newVolume] = value
      const volumeValue = newVolume/100
      audioRef.current.volume = volumeValue
      setVolume(volumeValue)
    }

    const handleclickVolume = () => {
        if (volume === 0 || 0.0) {
            const previusVolume = previusVolumeRef.current
            audioRef.current.volume = previusVolume
            setVolume(previusVolume)
        } else {
            previusVolumeRef.current = volume
            audioRef.current.volume = 0
            setVolume(0)
        }
    }

    return (
        <div className="flex w-fit items-center gap-x-2">
            <button className="p-1 opacity-70 cursor-pointer hover:opacity-100" onClick={handleclickVolume}>
                {volume === 0 || 0.0
                    ? <MutedVolume/>
                    : volume <= 0.5
                        ? <MinVolume/>
                        : <MaxVolume/>
                }
            </button>

            <Slider
                onValueChange={handleChangeValue}
                defaultValue={volume}
                value={[volume*100]}
                max={100}
                step={1}
                className="relative group select-none touch-none w-30 h-5 cursor-pointer flex items-center"
            />
        </div>
    )
}

export const Player = () => {    
    const { currentMusic, isPlaying, setIsPlaying, volume } = usePlayerStore(state => state)
    const audioRef = useRef()

    useEffect(() => {
        isPlaying
          ? audioRef.current.play()
          : audioRef.current.pause()
    }, [isPlaying])

    useEffect(() => {
        const { song, playlist, songs } = currentMusic

        if (song) {
            const src = `/music/${playlist?.id}/0${song.id}.mp3`
            audioRef.current.src = src
            audioRef.current.volume = volume
            if (isPlaying) audioRef.current.play()
        }
    }, [currentMusic])

    const handleClickMuted = () => {
        if (audioRef.current.src) {
            setIsPlaying(!isPlaying)
        }
    }
    
    return (
        <div className="w-full h-full px-4 z-50 flex flex-row justify-between items-center">
            <div className="w-1/5 flex items-cneter">
                {currentMusic.song && <CurrentSong {...currentMusic.song} />}
            </div>

            <div className="w-2/5 flex flex-col items-center justify-center gap-2">
                <button onClick={handleClickMuted}
                className="bg-white rounded-full p-2 w-8 h-8 flex items-center justify-center duration-150 cursor-pointer hover:scale-104"
                >
                    {isPlaying ? <Pause /> : <Play />}
                </button>

                <SongControl audio={audioRef} />
            </div>

            <div className="w-1/5 grid place-content-center">
                <VolumeControl audioRef={audioRef}/>
            </div>

            <audio ref={audioRef}></audio>
        </div>
    )
}