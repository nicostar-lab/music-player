import { createContext, useContext, useEffect, useState } from "react";

const MusicContext = createContext();

const song = [
  {
    id: 1,
    title: "Airplane Mode",
    artist: "Limbo",
    url: "/songs/Airplane Mode - Limbo (Lyrics).mp3",
    duration: "2:48",
  },
  {
    id: 2,
    title: "No Dey Form",
    artist: "AV",
    url: "/songs/AV - No Dey Form (Official Video).mp3",
    duration: "2:43",
  },
  {
    id: 3,
    title: "intro",
    artist: "LDV",
    url: "/songs/intro.mp3",
    duration: "1:08",
  },
  {
    id: 4,
    title: "jersey",
    artist: "LDV",
    url: "/songs/jersey_150BPM.wav",
    duration: "2:01",
  },
  {
    id: 5,
    title: "FUN",
    artist: "Rema",
    url: "/songs/Rema - FUN.mp3",
    duration: "3:09",
  },
  {
    id: 6,
    title: "Now Or Never",
    artist: "TKANDZ",
    url: "/songs/TKANDZ - Now Or Never (Lyrics)  If I could do it then why cant you tiktok.mp3",
    duration: "2:04",
  },
  {
    id: 7,
    title: "Soweto",
    artist: "Victony",
    url: "/songs/Victony - Soweto with Don Toliver, Rema & Tempoe (Official Video).mp3",
    duration: "3:41",
  },
  {
    id: 7,
    title: "Yarden",
    artist: "Wetin",
    url: "/songs/Yarden - Wetin (official video).mp3",
    duration: "1:47",
  },
];

export const MusicProvider = ({ children }) => {
  const [allsongs, setAllsongs] = useState(song);
  const [currentSong, setCurrentSong] = useState(song[0]);
  const [currentSongindex, setCurrentSongindex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlists, setPlaylists] = useState([]);


  useEffect(() => {
    const storedPlaylists = localStorage.getItem("playlists");
    if (storedPlaylists) {
      setPlaylists(JSON.parse(storedPlaylists));
    }
  }, []);


  useEffect(() => {
    if (playlists.length > 0) {
      localStorage.setItem("playlists", JSON.stringify(playlists));
    } else {
      localStorage.removeItem("playlists");
    }
  }, [playlists]);

  const handleCard = (song, index) => {
    setCurrentSong(song);
    setCurrentSongindex(index);
    setIsPlaying(false);
  };

  const NextTrack = () => {
    setCurrentSongindex((prev) => {
      const next = (prev + 1) % allsongs.length;
      setCurrentSong(allsongs[next]);
      return next;
    });
  };
  const PrevTrack = () => {
    setCurrentSongindex((prev) => {
      const next = prev === 0 ? allsongs.length - 1 : prev - 1;
      setCurrentSong(allsongs[next]);
      return next;
    });
  };

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";

    const minutes = Math.floor(time / 60);
    const secondes = Math.floor(time % 60);

    return `${minutes}:${secondes.toString().padStart(2, "0")}`;
  };

  const createPlaylist = (name) => {
    const newPlaylist = {
      id: Date.now(),
      name,
      songs: [],
    };

    setPlaylists((prev) => [...prev, newPlaylist]);
  };

  const addSongtoPlaylist = (playlistId, song) => {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id === playlistId) {
          return { ...playlist, songs: [...playlist.songs, song] };
        }
        return playlist;
      })
    );
  };

  const deletePlaylist = (playlistId) => {
    setPlaylists((prev) =>
      prev.filter((playlist) => playlist.id !== playlistId)
    );
  };

  const Play = () => {
    setIsPlaying(true);
  };
  const Pause = () => {
    setIsPlaying(false);
  };
  return (
    <MusicContext.Provider
      value={{
        allsongs,
        currentSong,
        handleCard,
        currentSongindex,
        currentTime,
        formatTime,
        duration,
        setDuration,
        setCurrentTime,
        NextTrack,
        PrevTrack,
        isPlaying,
        Play,
        Pause,
        volume,
        setVolume,
        createPlaylist,
        playlists,
        addSongtoPlaylist,
        deletePlaylist,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const contextValue = useContext(MusicContext);
  if (!contextValue) {
    throw new Error("yoooo that cap");
  }
  return contextValue;
};
