import { useState } from "react";
import { useMusic } from "../context/MusicContext";
import { Trash } from "lucide-react";

export const Playlist = () => {
  const [playlistName, setPlaylistName] = useState("");
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const {
    playlists,
    createPlaylist,
    allsongs,
    addSongtoPlaylist,
    currentSongindex,
    handleCard,
    deletePlaylist
  } = useMusic();

  const filteredSongs = allsongs.filter((song) => {
    const matches =
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase());

    const isAlreadyInPLaylist = selectedPlaylist?.songs?.some(
      (playlistSong) => playlistSong.id === song.id
    );

    return matches && !isAlreadyInPLaylist;
  });

  const handlePlaylist = () => {
    if (playlistName.trim()) {
      createPlaylist(playlistName.trim());
      setPlaylistName("");
    }
  };
  const handleAddSong = (song) => {
    if (selectedPlaylist) {
      addSongtoPlaylist(selectedPlaylist.id, song);
      setSearchQuery("");
      setShowDropdown(false);
    }
  };

  const deletePlaylistComfirmation = (playlist) => {
    if(window.confirm(`Are you sure you want to delete the playlist "${playlist.name}"?`)){
      deletePlaylist(playlist.id);
    }
  }
  return (
    <div className="bg-base-300 p-4 rounded-lg shadow-lg h-100 w-full flex flex-col gap-2">
      <div className=" bg-base-200 p-4 rounded-lg shadow-lg">
        <p>Create a playlist</p>
        <div className=" flex items-center justify-center gap-4 mt-4">
          <input
            type="text"
            value={playlistName}
            onChange={(e) => setPlaylistName(e.target.value)}
            placeholder="Playlist name..."
            className="input w-full max-w-xs"
          />
          <button className=" btn btn-info" onClick={handlePlaylist}>
            Create
          </button>
        </div>
      </div>
      <div className=" overflow-y-auto">
        {playlists.length === 0 ? (
          <p className=" text-center">Aucune playlist pour le moment</p>
        ) : (
          playlists.map((playlist, key) => (
            <div
              key={key}
              className=" bg-base-200 p-4 rounded-lg shadow-lg flex flex-col items-center justify-center gap-4 mt-4"
            >
              <div className=" flex items-center justify-between w-full">
                <h3>{playlist.name}</h3>
                <button className="btn btn-error btn-sm " onClick={()=>deletePlaylistComfirmation(playlist)}>
                  Delete <Trash className=" h-4" />
                </button>
              </div>
              <div className="w-full">
                <input
                  type="text"
                  placeholder="Search to add new song"
                  className=" input w-full"
                  value={
                    selectedPlaylist?.id === playlist.id ? searchQuery : ""
                  }
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedPlaylist(playlist);
                    setShowDropdown(e.target.value.length > 0);
                  }}
                  onFocus={(e) => {
                    setSelectedPlaylist(playlist);
                    setShowDropdown(e.target.value.length > 0);
                  }}
                />
                {selectedPlaylist?.id === playlist.id && showDropdown && (
                  <div>
                    {filteredSongs.length === 0 ? (
                      <div className=" p-2 bg-base-300 rounded-lg">
                        Aucun resultat
                      </div>
                    ) : (
                      filteredSongs.slice(0, 3).map((song, key) => (
                        <div
                          key={key}
                          className=" flex items-center justify-between bg-base-300 py-4 px-2 cursor-pointer hover:bg-base-100 rounded-lg mt-1"
                          onClick={() => handleAddSong(song)}
                        >
                          <span>{song.title}</span>
                          <span className=" text-sm font-light">
                            {song.artist}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
              <div className="w-full">
                {playlist.songs.length === 0 ? (
                  <p className=" text-center">No songs in this playlist</p>
                ) : (
                  <div className=" flex flex-col gap-2">
                    {playlist.songs.map((song, key) => (
                      <div
                        key={key}
                        className={`flex  flex-col  bg-base-300 p-2 cursor-pointer rounded-lg mt-1 ${
                          currentSongindex ===
                          allsongs.findIndex((s) => s.id === song.id)
                            ? "bg-blue-400 "
                            : ""
                        }`}
                        onClick={() => handleCard(song, allsongs.findIndex((s) => s.id === song.id))}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span>{song.title}</span>
                          <span className=" text-sm text-gray-500">
                            {song.artist}
                          </span>
                        </div>
                        <span className="text-sm">{song.duration}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
