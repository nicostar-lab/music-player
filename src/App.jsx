import { BrowserRouter, Route, Routes } from "react-router";
import { MusicPlayer } from "./components/MusicPlayer";
import { AllSongs } from "./components/AllSongs";
import { Playlist } from "./components/Playlist";
import { MusicProvider } from "./context/MusicContext";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
    <MusicProvider>
      <div className=" flex items-center justify-center flex-col min-h-screen p-9 ">
       <Navbar />
        <main className=" flex items-center justify-center gap-8 w-full">
          <div className="w-150  flex items-center justify-end">
            <MusicPlayer />
          </div>
          <div className="w-110 flex items-center justify-start">
            <Routes>
              <Route path="/" element={<AllSongs />} />
              <Route path="/playlist" element={<Playlist />} />
            </Routes>
          </div>
        </main>
      </div>
    </MusicProvider>
      
    </BrowserRouter>
  );
}

export default App;
