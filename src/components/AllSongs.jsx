
import { Play, Music2 } from "lucide-react";
import { useMusic } from "../context/MusicContext";

export const AllSongs = () => {
  const { allsongs, handleCard, currentSongindex } = useMusic();

  return (
    <div className=" bg-base-300 p-4 rounded-lg shadow-lg h-100 w-full flex flex-col">
      <h2 className=" text-xl font-bold text-center">All Songs({allsongs.length})</h2>
      <div className="flex-1 w-full mt-4 overflow-x-hidden flex flex-col">
        {allsongs.map((song, key) => (
          <div
            key={key}
            onClick={() => handleCard(song, key)}
            className={` ${
              currentSongindex === key
                ? " flex items-center justify-between bg-base-100  p-4 m-2 rounded-lg shadow-md w-full cursor-pointer hover:bg-base-100"
                : " flex items-center justify-between bg-base-200 p-4 m-2 rounded-lg shadow-md w-full cursor-pointer hover:bg-base-100"
            }`}
          >
            <div className=" flex flex-col gap-4">
              <h3 className=" font-semibold text-xl">{song.title}</h3>
              <p className=" text-sm">
                {song.artist} - <span className="text-xs">{song.duration}</span>
              </p>
            </div>
            <div>{currentSongindex === key ? <Music2 /> : <Play />}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
