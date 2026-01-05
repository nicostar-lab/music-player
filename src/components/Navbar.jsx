import { Link, useLocation } from "react-router"


export const Navbar = () => {

    const location = useLocation();
    return (
        <div className="navbar bg-base-300 w-267 mb-8 p-4 rounded-lg shadow-lg flex items-center justify-between">
            <Link to={"/"} className="text-xl font-bold text-info">My Music Player</Link>
            <div className=" flex items-center justify-center gap-4">
               <Link to={"/"} className={`btn btn-neutral ${location.pathname === "/" ? "btn-active" : "opacity-50"}`}>All Songs</Link>
               <Link to={"/playlist"} className={`btn btn-neutral ${location.pathname === "/playlist" ? "btn-active" : "opacity-50"}`}>Playlist</Link>
            </div>
        </div>
    )
}