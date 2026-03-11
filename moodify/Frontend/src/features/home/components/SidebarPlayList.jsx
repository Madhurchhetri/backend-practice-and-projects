import React from "react"
import { SongContext } from "./song.context"
import { useContext } from "react"
import './sidebar.scss'
import { Link } from "react-router-dom"
import '../../shared/styles/button.scss'


const SidebarPlaylist = () => {

const {songs,setSong,song} = useContext(SongContext)

return (
<div className="playlist">

<button className="button createPlaylist"><Link to='/upload' >Create PlayList</Link></button>

{songs.map((s)=>(
<div
key={s._id}
className={`playlist-item ${song?._id === s._id ? "active":""}`}
onClick={()=>setSong(s)}
>
    <div className="icon">🎵</div>

<img src={s.posterUrl} width="40" height='40'/>

<div className="song-name">
<p>{s.title}</p>
<span>{s.mood}</span>
</div>

</div>
))}

</div>
)

}

export default SidebarPlaylist