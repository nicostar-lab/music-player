import { useEffect, useRef } from "react";
import {
  PauseIcon,
  Play,
  PlayIcon,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { useMusic } from "../context/MusicContext";

export const MusicPlayer = () => {
  const {
    currentSong,
    isPlaying,
    volume,
    setVolume,
    duration,
    formatTime,
    currentTime,
    setDuration,
    setCurrentTime,
    NextTrack,
    PrevTrack,
    Play,
    Pause,
  } = useMusic();

  const audioRef = useRef(null);

  const handldeTimechange = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };
  const handldeVolumechange = (e) => {
    
    const newvolume = parseFloat(e.target.value);
    setVolume(newvolume);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) audio.play().catch((err) => console.error(err));
    else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume
  }, [volume]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetaData = () => {
      setDuration(audio.duration);
    };
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    const handleEnded = () => {
      NextTrack();
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetaData);
    audio.addEventListener("canplay", handleLoadedMetaData);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetaData);
      audio.removeEventListener("canplay", handleLoadedMetaData);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);

    };
  }, [setDuration, currentSong, setCurrentTime, NextTrack]);


  useEffect(()=>{
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
  }, [currentSong, setCurrentTime, setDuration]);

  return (
    <div className=" w-full bg-base-300 h-100 rounded-2xl shadow-lg flex items-center justify-center flex-col gap-10">
      <audio
        ref={audioRef}
        src={currentSong.url}
        preload="metadata"
        crossOrigin="anonymous"
      />
      <div>
        {currentSong && (
          <div className="flex items-center justify-center flex-col p-4">
            {currentSong.image ? (
              <img
                src={currentSong.image}
                alt={currentSong.title}
                className="w-16 h-16 rounded-full object-cover mb-4"
              />
            ) : <img
                src="/images.jpg"
                alt="default"
                className="w-16 h-16 rounded-full object-cover mb-4"
              /> }
            <div className="text-center">
              <h3 className="text-lg font-semibold">{currentSong.title}</h3>
              <p className="text-sm text-gray-500">{currentSong.artist}</p>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center gap-4 w-full justify-center">
        <span>{formatTime(currentTime)}</span>
        <input
        
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime || 0}
          onChange={handldeTimechange}
          className=" range-active range"
        />
        <span>{formatTime(duration)}</span>
      </div>
      <div className=" flex items-center justify-center gap-5">
        <div className=" btn btn-circle btn-accent" onClick={PrevTrack}>
          <SkipBack />
        </div>
        <div
          className=" btn btn-circle btn-info"
          onClick={() => (isPlaying ? Pause() : Play())}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </div>
        <div className=" btn btn-circle btn-accent" onClick={NextTrack}>
          <SkipForward />
        </div>
      </div>
      <div className="flex items-center justify-center gap-1 w-full">
        <Volume2 />

        <input
          className=" range range-sm "
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={volume}
          onChange={handldeVolumechange}
         
        />
      </div>
    </div>
  );
};
